import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  Briefcase,
  Target,
  BookOpen,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  X,
  Building2,
  Award,
  Clock,
  Star,
  Sparkles,
  Camera,
  Upload,
  Image as ImageIcon,
} from "lucide-react";

interface CompleteProfileProps {
  onClose: () => void;
  onComplete: (data: any) => void;
}

export default function CompleteProfile({
  onClose,
  onComplete,
}: CompleteProfileProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const totalSteps = 5;

  // Form data state
  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    currentStatus: "",

    // Step 2: Education & Experience
    highestQualification: "",
    fieldOfStudy: "",
    graduationYear: "",
    hasWorkExperience: "",
    yearsOfExperience: "",
    currentOccupation: "",

    // Step 3: Goals & Preferences
    primaryGoal: "",
    secondaryInterests: [] as string[],
    preferredSectors: [] as string[],
    preparationStage: "",
    locationPreferences: [] as string[],

    // Step 4: Additional Details
    keySkills: [] as string[],
    languages: [] as string[],
    specificRequirements: "",

    // Step 5: Final Review
    review: "",
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleMultiSelect = (field: string, value: string) => {
    setFormData((prev) => {
      const currentValues = prev[field as keyof typeof prev] as string[];
      if (currentValues.includes(value)) {
        return {
          ...prev,
          [field]: currentValues.filter((v) => v !== value),
        };
      } else {
        return { ...prev, [field]: [...currentValues, value] };
      }
    });
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit form
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        onComplete(formData);
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 2000);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Basic Information";
      case 2:
        return "Education & Experience";
      case 3:
        return "Goals & Preferences";
      case 4:
        return "Additional Details";
      case 5:
        return "Upload Profile Picture";
      default:
        return "";
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case 1:
        return "Let's start with your basic details";
      case 2:
        return "Tell us about your educational background";
      case 3:
        return "What are your career goals and interests?";
      case 4:
        return "Help us personalize your experience";
      case 5:
        return "Add a photo to your profile (Optional)";
      default:
        return "";
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return (
          formData.fullName.trim() !== "" &&
          formData.email.trim() !== "" &&
          formData.currentStatus !== ""
        );
      case 2:
        return (
          formData.highestQualification !== "" &&
          formData.fieldOfStudy.trim() !== ""
        );
      case 3:
        return (
          formData.primaryGoal !== "" && formData.preparationStage !== ""
        );
      case 4:
        return true; // Optional step
      case 5:
        return true; // Optional - profile picture step
      default:
        return false;
    }
  };

  const currentStatusOptions = [
    "Student (Undergraduate)",
    "Student (Postgraduate)",
    "Fresh Graduate",
    "Working Professional",
    "Preparing for Exams (Full-time)",
    "Between Jobs",
    "Other",
  ];

  const qualificationOptions = [
    "12th Pass",
    "Diploma",
    "Bachelor's Degree (Pursuing)",
    "Bachelor's Degree (Completed)",
    "Master's Degree (Pursuing)",
    "Master's Degree (Completed)",
    "PhD/Doctorate",
  ];

  const fieldOfStudyOptions = [
    "Arts/Humanities",
    "Commerce",
    "Science",
    "Engineering",
    "Medical",
    "Law",
    "Management",
    "Social Sciences",
    "Other",
  ];

  const primaryGoalOptions = [
    { id: "upsc-cse", label: "UPSC Civil Services", icon: Award },
    { id: "state-pcs", label: "State PCS", icon: Building2 },
    { id: "banking", label: "Banking Exams (IBPS, SBI)", icon: Briefcase },
    { id: "ssc", label: "SSC (CGL, CHSL, MTS)", icon: BookOpen },
    { id: "railway", label: "Railway Exams", icon: Target },
    { id: "defense", label: "Defense Services", icon: Star },
    { id: "corporate", label: "Corporate Jobs", icon: Building2 },
    { id: "higher-studies", label: "Higher Studies", icon: GraduationCap },
    { id: "other", label: "Other Opportunities", icon: Sparkles },
  ];

  const sectorOptions = [
    "Government/Public Sector",
    "Banking & Finance",
    "Defense & Security",
    "Education & Research",
    "Healthcare",
    "IT & Technology",
    "Corporate/Private Sector",
    "Public Sector Undertakings (PSU)",
    "Legal Services",
    "Administrative Services",
  ];

  const preparationStageOptions = [
    { id: "beginner", label: "Just Started", desc: "New to preparation" },
    {
      id: "intermediate",
      label: "Intermediate",
      desc: "6+ months of preparation",
    },
    { id: "advanced", label: "Advanced", desc: "1+ year of preparation" },
    { id: "experienced", label: "Experienced", desc: "Multiple attempts" },
  ];

  const skillOptions = [
    "General Studies",
    "Current Affairs",
    "History",
    "Geography",
    "Polity",
    "Economy",
    "Science & Technology",
    "Environment & Ecology",
    "Ethics",
    "Essay Writing",
    "Answer Writing",
    "Optional Subject",
  ];

  const languageOptions = [
    "English",
    "Hindi",
    "Bengali",
    "Telugu",
    "Marathi",
    "Tamil",
    "Gujarati",
    "Kannada",
    "Malayalam",
    "Punjabi",
    "Odia",
    "Urdu",
  ];

  const locationOptions = [
    "Anywhere in India",
    "Delhi NCR",
    "Mumbai",
    "Bangalore",
    "Chennai",
    "Kolkata",
    "Hyderabad",
    "Pune",
    "Ahmedabad",
    "North India",
    "South India",
    "East India",
    "West India",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#2463EB] to-[#1E40AF] px-8 py-6">
          <button
            onClick={onClose}
            title="Close Profile Completion"
            className="absolute right-6 top-6 w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all group"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white">
                Complete Your Profile
              </h2>
              <p className="text-sm text-white/80">
                Step {currentStep} of {totalSteps}: {getStepTitle()}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex gap-2">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <div
                key={index}
                className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden"
              >
                <div
                  className={`h-full bg-white transition-all duration-500 ${
                    index < currentStep ? "w-full" : "w-0"
                  }`}
                ></div>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto scrollbar-hide" style={{ maxHeight: "calc(90vh - 220px)" } as React.CSSProperties}>
          <div className="p-8">
            {/* Loading State */}
            {isSubmitting && (
              <div className="h-full flex items-center justify-center py-20 animate-in fade-in duration-300">
                <div className="text-center">
                  <div className="mb-6 flex justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-[#E5E7EB] border-t-[#2463EB] rounded-full animate-spin"></div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#1F2937] mb-2">
                    Saving Your Profile...
                  </h3>
                  <p className="text-[#6B7280]">
                    Please wait while we process your information
                  </p>
                </div>
              </div>
            )}

            {/* Success State */}
            {isSuccess && (
              <div className="h-full flex items-center justify-center py-20 animate-in fade-in zoom-in-95 duration-300">
                <div className="text-center max-w-md">
                  <div className="mb-8 flex justify-center">
                    <div className="relative">
                      {/* Animated success circle */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#10B981] to-[#059669] rounded-full blur-2xl opacity-30 animate-pulse"></div>
                      <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center">
                        <CheckCircle className="w-12 h-12 text-white" />
                      </div>
                    </div>
                  </div>
                  <h2 className="text-2xl font-semibold text-[#1F2937] mb-3">
                    Profile Saved Successfully!
                  </h2>
                  <p className="text-[#6B7280] text-base mb-8 leading-relaxed">
                    We saved your profile. You can view and edit anytime in your
                    profile page.
                  </p>
                  <button
                    onClick={onClose}
                    title="Finish and Close"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-sm hover:shadow-xl hover:shadow-[#2463EB]/30 transition-all duration-300 transform hover:scale-105"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}

            {/* Form Steps (only show if not submitting or success) */}
            {!isSubmitting && !isSuccess && (
              <>
                {/* Step Description */}
                <div className="mb-8 text-center">
                  <p className="text-base text-[#6B7280]">
                    {getStepDescription()}
                  </p>
                </div>

                {/* Step 1: Basic Information */}
                {currentStep === 1 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-5 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div className="md:col-span-2">
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Full Name <span className="text-[#DC2626]">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) =>
                              handleInputChange("fullName", e.target.value)
                            }
                            placeholder="Enter your full name"
                            title="Full Name"
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Email Address <span className="text-[#DC2626]">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              handleInputChange("email", e.target.value)
                            }
                            placeholder="your.email@example.com"
                            title="Email Address"
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Phone Number{" "}
                          <span className="text-[#6B7280] font-normal text-xs">
                            (Optional)
                          </span>
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                              handleInputChange("phone", e.target.value)
                            }
                            placeholder="+91 98765 43210"
                            title="Phone Number"
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Date of Birth */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Date of Birth{" "}
                          <span className="text-[#6B7280] font-normal text-xs">
                            (Optional)
                          </span>
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                          <input
                            type="date"
                            value={formData.dateOfBirth}
                            onChange={(e) =>
                              handleInputChange("dateOfBirth", e.target.value)
                            }
                            title="Date of Birth"
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Current Status */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Current Status <span className="text-[#DC2626]">*</span>
                        </label>
                        <select
                          value={formData.currentStatus}
                          onChange={(e) =>
                            handleInputChange("currentStatus", e.target.value)
                          }
                          className="w-full px-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all appearance-none bg-white"
                          title="Select Current Status"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%236B7280' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "right 1rem center",
                          } as React.CSSProperties}
                        >
                          <option value="">Select your current status</option>
                          {currentStatusOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Education & Experience */}
                {currentStep === 2 && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-right-5 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Highest Qualification */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Highest Qualification{" "}
                          <span className="text-[#DC2626]">*</span>
                        </label>
                        <select
                          value={formData.highestQualification}
                          onChange={(e) =>
                            handleInputChange(
                              "highestQualification",
                              e.target.value
                            )
                          }
                          title="Select Highest Qualification"
                          className="w-full px-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all appearance-none bg-white"
                        >
                          <option value="">Select qualification</option>
                          {qualificationOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Field of Study */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Field of Study <span className="text-[#DC2626]">*</span>
                        </label>
                        <select
                          value={formData.fieldOfStudy}
                          onChange={(e) =>
                            handleInputChange("fieldOfStudy", e.target.value)
                          }
                          title="Select Field of Study"
                          className="w-full px-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all appearance-none bg-white"
                        >
                          <option value="">Select field</option>
                          {fieldOfStudyOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Graduation Year */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Graduation Year{" "}
                          <span className="text-[#6B7280] font-normal text-xs">
                            (Expected/Actual)
                          </span>
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                          <input
                            type="text"
                            value={formData.graduationYear}
                            onChange={(e) =>
                              handleInputChange("graduationYear", e.target.value)
                            }
                            placeholder="e.g., 2024"
                            title="Graduation Year"
                            className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Work Experience */}
                      <div>
                        <label className="block text-sm font-normal text-[#4B5563] mb-2">
                          Do you have work experience?
                        </label>
                        <div className="flex gap-4">
                          <button
                            title="Has Work Experience"
                            onClick={() =>
                              handleInputChange("hasWorkExperience", "yes")
                            }
                            className={`flex-1 py-3.5 rounded-xl border transition-all ${
                              formData.hasWorkExperience === "yes"
                                ? "border-[#2463EB] bg-[#EEF2FF] text-[#2463EB] font-semibold"
                                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#2463EB]/30"
                            }`}
                          >
                            Yes
                          </button>
                          <button
                            title="No Work Experience"
                            onClick={() =>
                              handleInputChange("hasWorkExperience", "no")
                            }
                            className={`flex-1 py-3.5 rounded-xl border transition-all ${
                              formData.hasWorkExperience === "no"
                                ? "border-[#2463EB] bg-[#EEF2FF] text-[#2463EB] font-semibold"
                                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#2463EB]/30"
                            }`}
                          >
                            No
                          </button>
                        </div>
                      </div>

                      {/* Years of Experience (conditional) */}
                      {formData.hasWorkExperience === "yes" && (
                        <>
                          <div>
                            <label className="block text-sm font-normal text-[#4B5563] mb-2">
                              Years of Experience
                            </label>
                            <div className="relative">
                              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                              <input
                                type="text"
                                value={formData.yearsOfExperience}
                                onChange={(e) =>
                                  handleInputChange(
                                    "yearsOfExperience",
                                    e.target.value
                                  )
                                }
                                placeholder="e.g., 2 years"
                                title="Years of Experience"
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-normal text-[#4B5563] mb-2">
                              Current Occupation
                            </label>
                            <div className="relative">
                              <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                              <input
                                type="text"
                                value={formData.currentOccupation}
                                onChange={(e) =>
                                  handleInputChange(
                                    "currentOccupation",
                                    e.target.value
                                  )
                                }
                                placeholder="e.g., Software Engineer"
                                title="Current Occupation"
                                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                              />
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3: Goals & Preferences */}
                {currentStep === 3 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-5 duration-300">
                    {/* Primary Goal */}
                    <div>
                      <label className="block text-sm font-normal text-[#4B5563] mb-4">
                        Primary Goal <span className="text-[#DC2626]">*</span>
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {primaryGoalOptions.map((goal) => {
                          const Icon = goal.icon;
                          return (
                            <button
                              key={goal.id}
                              title={`Select Goal: ${goal.label}`}
                              onClick={() =>
                                handleInputChange("primaryGoal", goal.id)
                              }
                              className={`p-4 rounded-xl border transition-all text-left ${
                                formData.primaryGoal === goal.id
                                  ? "border-[#2463EB] bg-[#EEF2FF]"
                                  : "border-[#E5E7EB] bg-white hover:border-[#2463EB]/30"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                    formData.primaryGoal === goal.id
                                      ? "bg-gradient-to-br from-[#2463EB] to-[#1E40AF]"
                                      : "bg-[#F3F4F6]"
                                  }`}
                                >
                                  <Icon
                                    className={`w-5 h-5 ${
                                      formData.primaryGoal === goal.id
                                        ? "text-white"
                                        : "text-[#6B7280]"
                                    }`}
                                  />
                                </div>
                                <span
                                  className={`text-sm font-medium ${
                                    formData.primaryGoal === goal.id
                                      ? "text-[#2463EB]"
                                      : "text-[#1F2937]"
                                  }`}
                                >
                                  {goal.label}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preferred Sectors */}
                    <div>
                      <label className="block text-sm font-normal text-[#4B5563] mb-4">
                        Preferred Job Sectors{" "}
                        <span className="text-[#6B7280] font-normal text-xs">
                          (Select multiple)
                        </span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {sectorOptions.map((sector) => (
                          <button
                            key={sector}
                            title={`Select Sector: ${sector}`}
                            onClick={() =>
                              handleMultiSelect("preferredSectors", sector)
                            }
                            className={`px-4 py-3 rounded-xl border transition-all text-sm ${
                              formData.preferredSectors.includes(sector)
                                ? "border-[#2463EB] bg-[#EEF2FF] text-[#2463EB] font-medium"
                                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#2463EB]/30"
                            }`}
                          >
                            {sector}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Preparation Stage */}
                    <div>
                      <label className="block text-sm font-normal text-[#4B5563] mb-4">
                        Preparation Stage <span className="text-[#DC2626]">*</span>
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {preparationStageOptions.map((stage) => (
                          <button
                            key={stage.id}
                            title={`Select Stage: ${stage.label}`}
                            onClick={() =>
                              handleInputChange("preparationStage", stage.id)
                            }
                            className={`p-4 rounded-xl border transition-all text-left ${
                              formData.preparationStage === stage.id
                                ? "border-[#2463EB] bg-[#EEF2FF]"
                                : "border-[#E5E7EB] bg-white hover:border-[#2463EB]/30"
                            }`}
                          >
                            <div className="font-semibold text-sm text-[#1F2937] mb-1">
                              {stage.label}
                            </div>
                            <div className="text-xs text-[#6B7280]">
                              {stage.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Location Preferences */}
                    <div>
                      <label className="block text-sm font-normal text-[#4B5563] mb-4">
                        Location Preferences{" "}
                        <span className="text-[#6B7280] font-normal text-xs">
                          (Select multiple)
                        </span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {locationOptions.map((location) => (
                          <button
                            key={location}
                            title={`Select Location: ${location}`}
                            onClick={() =>
                              handleMultiSelect("locationPreferences", location)
                            }
                            className={`px-4 py-3 rounded-xl border transition-all text-sm ${
                              formData.locationPreferences.includes(location)
                                ? "border-[#2463EB] bg-[#EEF2FF] text-[#2463EB] font-medium"
                                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#2463EB]/30"
                            }`}
                          >
                            {location}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Additional Details */}
                {currentStep === 4 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-5 duration-300">
                    {/* Key Skills/Interests */}
                    <div>
                      <label className="block text-sm font-normal text-[#4B5563] mb-4">
                        Key Skills / Subjects of Interest{" "}
                        <span className="text-[#6B7280] font-normal text-xs">
                          (Select multiple)
                        </span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {skillOptions.map((skill) => (
                          <button
                            key={skill}
                            title={`Select Skill/Interest: ${skill}`}
                            onClick={() => handleMultiSelect("keySkills", skill)}
                            className={`px-4 py-3 rounded-xl border transition-all text-sm ${
                              formData.keySkills.includes(skill)
                                ? "border-[#2463EB] bg-[#EEF2FF] text-[#2463EB] font-medium"
                                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#2463EB]/30"
                            }`}
                          >
                            {skill}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Languages */}
                    <div>
                      <label className="block text-sm font-normal text-[#4B5563] mb-4">
                        Languages You're Comfortable With{" "}
                        <span className="text-[#6B7280] font-normal text-xs">
                          (Select multiple)
                        </span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {languageOptions.map((language) => (
                          <button
                            key={language}
                            title={`Select Language: ${language}`}
                            onClick={() =>
                              handleMultiSelect("languages", language)
                            }
                            className={`px-4 py-3 rounded-xl border transition-all text-sm ${
                              formData.languages.includes(language)
                                ? "border-[#2463EB] bg-[#EEF2FF] text-[#2463EB] font-medium"
                                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#2463EB]/30"
                            }`}
                          >
                            {language}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Specific Requirements */}
                    <div>
                      <label className="block text-sm font-normal text-[#4B5563] mb-2">
                        Any Specific Requirements or Notes{" "}
                        <span className="text-[#6B7280] font-normal text-xs">
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        value={formData.specificRequirements}
                        onChange={(e) =>
                          handleInputChange("specificRequirements", e.target.value)
                        }
                        placeholder="Tell us anything else that might help us serve you better..."
                        rows={4}
                        title="Specific Requirements or Notes"
                        className="w-full px-4 py-3.5 rounded-xl border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all resize-none"
                      />
                    </div>

                    {/* Success Message Preview */}
                    <div className="bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] rounded-xl p-6 border border-[#C7D2FE]">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#1F2937] mb-2">
                            You're Almost Done!
                          </h3>
                          <p className="text-sm text-[#6B7280] leading-relaxed">
                            Once you complete your profile, we'll start matching you
                            with relevant opportunities, personalized study
                            materials, and exam alerts tailored to your goals.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5: Upload Profile Picture */}
                {currentStep === 5 && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-right-5 duration-300">
                    {/* Center Content */}
                    <div className="max-w-2xl mx-auto">
                      {/* Profile Picture Preview */}
                      <div className="flex flex-col items-center mb-8">
                        <div className="relative group mb-6">
                          <div className="w-40 h-40 rounded-full border-4 border-dashed border-[#E5E7EB] bg-gradient-to-br from-[#F9FAFB] to-[#F3F4F6] flex items-center justify-center overflow-hidden transition-all group-hover:border-[#2463EB]">
                            {profileImage ? (
                              <img
                                src={profileImage}
                                alt="Profile"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="text-center">
                                <User className="w-16 h-16 text-[#9CA3AF] mx-auto mb-2" />
                                <p className="text-xs text-[#9CA3AF]">No photo yet</p>
                              </div>
                            )}
                          </div>
                          {profileImage && (
                            <button
                              onClick={() => setProfileImage(null)}
                              title="Remove Profile Image"
                              className="absolute top-0 right-0 w-10 h-10 rounded-full bg-[#DC2626] text-white flex items-center justify-center hover:bg-[#B91C1C] transition-all shadow-lg opacity-0 group-hover:opacity-100"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          )}
                        </div>

                        {/* Upload Instructions */}
                        <h3 className="text-xl font-semibold text-[#1F2937] mb-2 text-center">
                          {profileImage ? "Looking Great!" : "Add Your Profile Picture"}
                        </h3>
                        <p className="text-sm text-[#6B7280] text-center mb-6 max-w-md">
                          {profileImage
                            ? "Your profile picture has been uploaded successfully. You can change it anytime."
                            : "Upload a professional photo to complete your profile. This helps us personalize your experience."}
                        </p>

                        {/* Upload Button */}
                        <button
                          onClick={() => setShowImageUpload(true)}
                          title={profileImage ? "Change Profile Picture" : "Upload Profile Picture"}
                          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-dashed border-[#2463EB] bg-[#EEF2FF] text-[#2463EB] hover:bg-[#DBEAFE] hover:border-[#1E40AF] transition-all group"
                        >
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Camera className="w-6 h-6 text-white" />
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-base">
                              {profileImage ? "Change Profile Picture" : "Upload Profile Picture"}
                            </div>
                            <div className="text-xs text-[#6B7280] mt-0.5">
                              JPG, PNG or GIF (Max. 5MB)
                            </div>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-[#E5E7EB] px-8 py-5 bg-[#FAFBFC]">
          <div className="flex items-center justify-between">
            {/* Back Button */}
            <button
              onClick={handleBack}
              title="Go to Previous Step"
              disabled={currentStep === 1}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#374151] font-medium text-sm hover:bg-[#F9FAFB] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>

            {/* Step Indicator */}
            <div className="text-sm text-[#6B7280]">
              Step {currentStep} of {totalSteps}
            </div>

            {/* Next/Submit Button */}
            <button
              onClick={handleNext}
              title={currentStep === totalSteps ? "Complete Profile" : "Continue to Next Step"}
              disabled={!isStepValid()}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-sm hover:shadow-lg hover:shadow-[#2463EB]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              {currentStep === totalSteps ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Complete Profile
                </>
              ) : (
                <>
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Image Upload Popup */}
      {showImageUpload && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-2xl overflow-hidden animate-in zoom-in-95 duration-200 shadow-2xl">
            {/* Popup Header */}
            <div className="relative bg-gradient-to-r from-[#2463EB] to-[#1E40AF] px-6 py-5">
              <button
                onClick={() => setShowImageUpload(false)}
                title="Close Image Upload"
                className="absolute right-4 top-4 w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <Camera className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Upload Profile Picture
                  </h3>
                  <p className="text-xs text-white/70">
                    Choose a photo that represents you
                  </p>
                </div>
              </div>
            </div>

            {/* Popup Content */}
            <div className="p-6 space-y-6">
              {/* File Upload Area */}
              <div className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-8 bg-[#F9FAFB] hover:border-[#2463EB] hover:bg-[#EEF2FF] transition-all">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setProfileImage(reader.result as string);
                        setShowImageUpload(false);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                  id="profile-upload"
                  title="Upload Profile Picture"
                />
                <label
                  htmlFor="profile-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center mb-4">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-[#1F2937] mb-1">
                    Click to upload
                  </h4>
                  <p className="text-sm text-[#6B7280] text-center">
                    or drag and drop
                  </p>
                  <p className="text-xs text-[#9CA3AF] mt-2">
                    PNG, JPG or GIF (max. 5MB)
                  </p>
                </label>
              </div>

              {/* Quick Tips */}
              <div className="bg-[#EEF2FF] rounded-xl p-4 border border-[#DBEAFE]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#2463EB] flex items-center justify-center flex-shrink-0">
                    <ImageIcon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#1F2937] mb-2">
                      Tips for a great profile picture:
                    </h4>
                    <ul className="space-y-1 text-xs text-[#6B7280]">
                      <li>• Use a clear, well-lit photo</li>
                      <li>• Face should be clearly visible</li>
                      <li>• Professional or friendly appearance</li>
                      <li>• Square format works best</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Popup Footer */}
            <div className="border-t border-[#E5E7EB] px-6 py-4 bg-[#FAFBFC]">
              <button
                onClick={() => setShowImageUpload(false)}
                title="Cancel Upload"
                className="w-full px-6 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#374151] font-medium text-sm hover:bg-[#F9FAFB] transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}