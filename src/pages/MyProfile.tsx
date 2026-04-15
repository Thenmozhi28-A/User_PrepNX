import { useState, useEffect } from "react";
import {
  User,
  Camera,
  Edit3,
  Save,
  X,
  Shield,
  Loader2,
  GraduationCap,
  Lock,
} from "lucide-react";
import { useGetProfileQuery, useUpdateProfileMutation } from "../api/profileApi";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { profileUpdateSchema } from "../yup/Schema";
import { toast } from "sonner";
import Button from "../app/components/Button";
import Input from "../app/components/Input";
import { Checkbox } from "../app/components/ui/checkbox";
import { Switch } from "../app/components/ui/switch";
import { Label } from "../app/components/ui/label";

interface ProfileFormValues {
  name: string;
  email: string;
  mobileNumber: string;
  dateOfBirth: string;
  gender: string;
  hometown: string;
  state: string;
  currentStatus: string;
  educationLevel: string;
  mfaEnabled: boolean;
}

export default function MyProfile() {
  const [isEditMode, setIsEditMode] = useState(false);
  const { data: profileData, isLoading: isProfileLoading, refetch } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: yupResolver(profileUpdateSchema) as any,
    defaultValues: {
      mfaEnabled: false,
    }
  });

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Password state
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const userData = profileData?.data || {};
  console.log("Profile Data Response:", profileData);

  useEffect(() => {
    if (profileData?.data) {
      const data = profileData.data;
      reset({
        name: data.name || "",
        email: data.email || "",
        mobileNumber: data.mobileNumber || "",
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth).toISOString().split("T")[0] : "",
        gender: data.gender || "",
        hometown: data.hometown || "",
        state: data.state || "",
        currentStatus: data.currentStatus || "",
        educationLevel: data.educationLevel || "",
        mfaEnabled: data.mfaEnabled || false,
      });
      setProfileImage(data.profilePic || data.profileImage || data.profilePicture || null);
    }
  }, [profileData, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onUpdateProfile = async (data: ProfileFormValues) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("mobileNumber", data.mobileNumber);
      formData.append("dateOfBirth", data.dateOfBirth);
      formData.append("gender", data.gender);
      formData.append("hometown", data.hometown);
      formData.append("state", data.state);
      formData.append("currentStatus", data.currentStatus);
      formData.append("educationLevel", data.educationLevel);
      formData.append("mfaEnabled", String(data.mfaEnabled));

      if (imageFile) {
        formData.append("profilePic", imageFile);
      }

      const result = await updateProfile(formData).unwrap();
      if (result.statusCode === 200) {
        toast.success("Profile updated successfully!");
        setIsEditMode(false);
        refetch();
      } else {
        toast.error(result.message || "Failed to update profile");
      }
    } catch (err: any) {
      toast.error(err.data?.message || "An error occurred");
    }
  };

  const handlePasswordChange = async () => {
    if (!passwords.currentPassword || !passwords.newPassword) {
      toast.error("Please fill in both password fields");
      return;
    }
    toast.info("Password update sequence triggered...");
    setPasswords({ currentPassword: "", newPassword: "" });
  };

  if (isProfileLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#2463EB]" />
      </div>
    );
  }



  return (
    <div className="bg-[#F8FAFC] min-h-screen p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E2E8F0] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#2463EB]/5 rounded-bl-full flex items-center justify-center">
            <Shield className="w-12 h-12 text-[#2463EB]/20" />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-16 h-16 text-white" />
                )}
              </div>
              {isEditMode && (
                <div className="absolute -bottom-2 -right-2">
                  <Label
                    htmlFor="profile-upload"
                    className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center cursor-pointer shadow-lg hover:bg-[#F8FAFC] transition-colors"
                  >
                    <Camera className="w-5 h-5 text-[#64748B]" />
                    <input
                      id="profile-upload"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageChange}
                      title="Update profile picture"
                      aria-label="Update profile picture"
                    />
                  </Label>
                </div>
              )}
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-[#0F172A] mb-1">{userData.name || "Set your name"}</h1>
              <p className="text-[#64748B] mb-4">{userData.email}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <div className="px-4 py-1.5 rounded-full bg-[#EFF6FF] text-[#2463EB] text-sm font-semibold border border-[#DBEAFE]">
                  {userData.currentStatus || "Status Not Set"}
                </div>
                <div className="px-4 py-1.5 rounded-full bg-[#F1F5F9] text-[#64748B] text-sm font-medium border border-[#E2E8F0]">
                  {userData.educationLevel || "Level Not Set"}
                </div>
              </div>
            </div>

            <div className="shrink-0 w-48">
              <Button
                type="button"
                onClick={() => setIsEditMode(!isEditMode)}
                variant={isEditMode ? "outline" : "primary"}
                icon={isEditMode ? X : Edit3}
                className="rounded-2xl font-bold"
              >
                {isEditMode ? "Cancel" : "Edit Profile"}
              </Button>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onUpdateProfile)} className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-[#0F172A]">
          {/* Main Info Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E2E8F0]">
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <User className="w-6 h-6 text-[#2463EB]" /> Personal Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  {...register("name")}
                  disabled={!isEditMode}
                  error={errors.name?.message}
                  placeholder="Enter your name"
                />
                <Input
                  label="Email Address"
                  {...register("email")}
                  readOnly
                  disabled
                  className="bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed"
                />
                <Input
                  label="Mobile Number"
                  {...register("mobileNumber")}
                  disabled={!isEditMode}
                  error={errors.mobileNumber?.message}
                  placeholder="Enter mobile number"
                  type="tel"
                />
                <Input
                  label="Date of Birth"
                  type="date"
                  {...register("dateOfBirth")}
                  error={errors.dateOfBirth?.message}
                  disabled={!isEditMode}
                />

                <div className="w-full">
                  <Label className="block text-sm font-medium text-[#374151] mb-2">Gender</Label>
                  <select
                    {...register("gender")}
                    disabled={!isEditMode}
                    className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2463EB] focus:border-transparent hover:bg-[#F9FAFB] transition-all disabled:opacity-70 disabled:cursor-not-allowed font-medium appearance-none bg-white"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender?.message && <p className="mt-1 text-xs text-red-500">{errors.gender.message}</p>}
                </div>

                <Input
                  label="Hometown"
                  {...register("hometown")}
                  disabled={!isEditMode}
                  error={errors.hometown?.message}
                  placeholder="Enter hometown"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E2E8F0]">
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-[#2463EB]" /> Onboarding Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="w-full">
                  <Label className="block text-sm font-medium text-[#374151] mb-2">Current Status</Label>
                  <select
                    {...register("currentStatus")}
                    disabled={!isEditMode}
                    className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2463EB] focus:border-transparent hover:bg-[#F9FAFB] transition-all disabled:opacity-70 disabled:cursor-not-allowed font-medium appearance-none bg-white"
                  >
                    <option value="">Select Status</option>
                    <option value="Student">Student</option>
                    <option value="Working Professional">Working Professional</option>
                    <option value="Full-time Aspirant">Full-time Aspirant</option>
                  </select>
                  {errors.currentStatus?.message && <p className="mt-1 text-xs text-red-500">{errors.currentStatus.message}</p>}
                </div>
                <div className="w-full">
                  <Label className="block text-sm font-medium text-[#374151] mb-2">Education Level</Label>
                  <select
                    {...register("educationLevel")}
                    disabled={!isEditMode}
                    className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2463EB] focus:border-transparent hover:bg-[#F9FAFB] transition-all disabled:opacity-70 disabled:cursor-not-allowed font-medium appearance-none bg-white"
                  >
                    <option value="">Select Level</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="PhD">PhD</option>
                  </select>
                  {errors.educationLevel?.message && <p className="mt-1 text-xs text-red-500">{errors.educationLevel.message}</p>}
                </div>

                <div className="md:col-span-2">
                  <Input
                    label="State"
                    {...register("state")}
                    disabled={!isEditMode}
                    error={errors.state?.message}
                    placeholder="Enter state"
                  />
                </div>
              </div>


            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#E2E8F0]">
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <Lock className="w-6 h-6 text-[#2463EB]" /> Change Password
              </h2>

              <div className="space-y-6">
                <Input
                  label="Current Password"
                  type="password"
                  value={passwords.currentPassword}
                  onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                  placeholder="••••••••"
                  showPasswordToggle
                />
                <Input
                  label="New Password"
                  type="password"
                  value={passwords.newPassword}
                  onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                  placeholder="••••••••"
                  showPasswordToggle
                />
                <Button
                  type="button"
                  onClick={handlePasswordChange}
                  className="bg-[#0F172A] hover:bg-[#1E293B] font-bold"
                >
                  Update Password
                </Button>
              </div>
            </div>

            <div className="bg-blue-100 rounded-3xl p-8 shadow-lg text-white">
              <div className="w-12 h-12 rounded-2xl bg-white/50 flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <h2 className="text-xl font-bold mb-4 text-black">Security Settings</h2>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/50 border border-white/20">
                <div className="text-sm font-bold text-black">2-Factor Auth (MFA)</div>
                <Controller
                  name="mfaEnabled"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={!isEditMode}
                    />
                  )}
                />
              </div>
              <p className="mt-4 text-xs text-black leading-relaxed">
                Enable Multi-Factor Authentication for enhanced security on your PrepNX account.
              </p>
            </div>

            {isEditMode && (
              <Button
                type="submit"
                isLoading={isUpdating}
                loadingText="Saving Changes"
                icon={Save}
                className="py-4 text-lg font-bold rounded-3xl group"
              >
                Save All Changes
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
