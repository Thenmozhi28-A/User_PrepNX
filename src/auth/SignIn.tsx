import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'sonner';
import { signInSchema } from '../yup/Schema';
import RightSide from '../app/components/ui/RightSide';
import Input from '../app/components/Input';
import Button from '../app/components/Button';

export default function SignIn() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(signInSchema)
  });

  // Handle form submission
  const onSignInSubmit = (data: any) => {
    setIsLoading(true);

    // Simulate API call and save data for registration
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('signupData', JSON.stringify({
        name: data.fullName,
        email: data.email,
        password: data.password,
        mobileNumber: data.mobileNumber
      }));
      toast.success('Details saved! Please choose your plan.');
      navigate('/choose-plan');
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-white overflow-y-auto scrollbar-hide">
      {/* Left Side - Form Section - 50% */}
      <div className="w-1/2 flex items-center justify-center px-12 py-12">
        <div className="w-full max-w-[480px]">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                <span className="text-white text-lg font-semibold">P</span>
              </div>
              <div className="text-[30px] font-semibold">
                <span className="bg-gradient-to-r from-[#2463EB] to-[#1E40AF] bg-clip-text text-transparent">Prep</span>
                <span className="text-[#1F2937]">NX</span>
              </div>
            </div>
          </div>

          {/* Sign Up Form */}
          <>
            {/* Heading */}
            <div className="mb-8">
              <h1 className="text-[2.5rem] font-semibold text-[#1F2937] mb-3 leading-tight whitespace-nowrap">
                Create Your PrepNX Account
              </h1>
              <p className="text-[#6B7280] text-lg leading-relaxed">
                Start your personalized UPSC preparation journey with AI-powered guidance.
              </p>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit(onSignInSubmit)}>
              {/* Full Name */}
              <Input
                label="Full Name"
                type="text"
                id="fullName"
                placeholder="Enter your full name"
                register={register('fullName')}
                error={errors.fullName?.message}
              />

              {/* Email */}
              <Input
                label="Email Address"
                type="email"
                id="email"
                placeholder="Enter your email"
                register={register('email')}
                error={errors.email?.message}
              />

              {/* Mobile Number */}
              <Input
                label="Mobile Number"
                type="text"
                id="mobileNumber"
                placeholder="Enter your 10-digit mobile number"
                register={register('mobileNumber')}
                error={errors.mobileNumber?.message}
              />

              {/* Password */}
              <Input
                label="Password"
                type="password"
                id="password"
                placeholder="Create a strong password"
                register={register('password')}
                error={errors.password?.message}
                showPasswordToggle
              />

              {/* Confirm Password */}
              <Input
                label="Confirm Password"
                type="password"
                id="confirmPassword"
                placeholder="Re-enter your password"
                register={register('confirmPassword')}
                error={errors.confirmPassword?.message}
                showPasswordToggle
              />

              {/* Submit Button */}
              <Button
                type="submit"
                title="Create Account"
                isLoading={isLoading}
                loadingText="Creating Account"
                className="mt-4"
              >
                Create Account
              </Button>
            </form>

            {/* Sign In Link */}
            <p className="text-center mt-4 text-[#6B7280]">
              Already have an account?{' '}
              <button
                title="Navigate to Login"
                onClick={() => navigate('/login')}
                className="text-[#2463EB] font-medium hover:text-[#1E40AF] transition-colors"
              >
                Log in
              </button>
            </p>
          </>
        </div>
      </div>

      <RightSide />
    </div>
  );
}