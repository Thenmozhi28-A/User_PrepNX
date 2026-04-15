import { useState } from 'react';
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { motion } from 'motion/react';
import { forgotPasswordSchema, resetPasswordSchema } from '../yup/Schema';
import RightSide from '../app/components/ui/RightSide';
import Input from '../app/components/Input';
import Button from '../app/components/Button';

type ForgotPasswordStep = 'email' | 'otp' | 'newPassword' | 'success';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<ForgotPasswordStep>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);

  const { register: registerEmail, handleSubmit: handleSubmitEmail, formState: { errors: errorsEmail } } = useForm({
    resolver: yupResolver(forgotPasswordSchema)
  });

  const { register: registerReset, handleSubmit: handleSubmitReset, formState: { errors: errorsReset } } = useForm({
    resolver: yupResolver(resetPasswordSchema)
  });

  // Handle email submission
  const onEmailSubmit = (data: any) => {
    setEmail(data.email);
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep('otp');
    }, 2000);
  };

  // Handle OTP input change
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  // Handle OTP backspace
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  // Handle resend OTP
  const handleResendOtp = () => {
    setOtp(['', '', '', '', '', '']);
    console.log('Resending OTP to:', email);
  };

  // Handle verify OTP
  const handleVerifyOtp = () => {
    const otpValue = otp.join('');
    if (otpValue.length === 6) {
      setIsLoading(true);
      console.log('Verifying OTP:', otpValue);
      
      setTimeout(() => {
        setIsLoading(false);
        setCurrentStep('newPassword');
      }, 2000);
    }
  };

  // Handle new password submission
  const onResetSubmit = () => {
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep('success');
    }, 2000);
  };

  // Handle success - redirect to login
  const handleGoToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-white overflow-y-auto scrollbar-hide">
      {/* Left Side - Form Section - 50% */}
      <div className="w-1/2 flex items-center justify-center px-12 py-12">
        <div className="w-full max-w-[480px]">
          {/* Logo - Only show on email and newPassword steps */}
          {(currentStep === 'email' || currentStep === 'newPassword') && (
            <div className="mb-12">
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
          )}

          {/* Step 1: Email Input */}
          {currentStep === 'email' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Heading */}
              <div className="mb-8">
                <h1 className="text-[2.5rem] font-semibold text-[#1F2937] mb-3 leading-tight">
                  Reset Your Password
                </h1>
                <p className="text-[#6B7280] text-lg leading-relaxed">
                  Enter your email address and we&#39;ll send you a code to reset your password.
                </p>
              </div>

              {/* Form */}
              <form className="space-y-5" onSubmit={handleSubmitEmail(onEmailSubmit)}>
                <Input
                  label="Email Address"
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  register={registerEmail('email')}
                  error={errorsEmail.email?.message}
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  title="Send Password Reset Code"
                  isLoading={isLoading}
                  loadingText="Sending Code"
                >
                  Send Reset Code
                </Button>

                {/* Back to Login */}
                <div className="mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    title="Return to Login Page"
                    onClick={() => navigate('/login')}
                    icon={ArrowLeft}
                  >
                    Back to Login
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* Step 2: OTP Verification */}
          {currentStep === 'otp' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              {/* Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 rounded-full bg-[#DBEAFE] flex items-center justify-center">
                  <Mail className="w-12 h-12 text-[#2463EB]" />
                </div>
              </div>

              {/* Title */}
              <h2 className="text-[2rem] font-semibold text-[#1F2937] mb-3">
                Verify Your Email
              </h2>

              {/* Subtext */}
              <p className="text-[#6B7280] text-base leading-relaxed mb-8">
                We&#39;ve sent a 6-digit reset code to<br />
                <span className="font-medium text-[#2463EB]">{email}</span>
              </p>

              {/* OTP Input Fields */}
              <div className="flex justify-center gap-3 mb-6">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    title={`OTP Digit ${index + 1}`}
                    className="w-16 h-16 text-center text-2xl font-semibold rounded-lg bg-[#F3F4F6] text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2463EB] focus:bg-white transition-all"
                  />
                ))}
              </div>

              {/* Resend OTP */}
              <button
                title="Resend Reset Code"
                onClick={handleResendOtp}
                className="text-[#6B7280] text-sm hover:text-[#2463EB] transition-colors mb-6"
              >
                Didn&#39;t receive the code? <span className="font-medium text-[#2463EB]">Resend Code</span>
              </button>

              {/* Verify Button */}
              <Button
                onClick={handleVerifyOtp}
                title="Verify Reset Code"
                isLoading={isLoading}
                loadingText="Verifying"
                disabled={otp.join('').length !== 6}
              >
                Verify Code
              </Button>

              {/* Back to email */}
              <button
                title="Change Email Address"
                onClick={() => setCurrentStep('email')}
                className="mt-4 text-sm text-[#6B7280] hover:text-[#2463EB] transition-colors"
              >
                Wrong email? Go back
              </button>
            </motion.div>
          )}

          {/* Step 3: New Password */}
          {currentStep === 'newPassword' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Heading */}
              <div className="mb-8">
                <h1 className="text-[2.5rem] font-semibold text-[#1F2937] mb-3 leading-tight">
                  Create New Password
                </h1>
                <p className="text-[#6B7280] text-lg leading-relaxed">
                  Your new password must be different from previously used passwords.
                </p>
              </div>

              {/* Form */}
              <form className="space-y-5" onSubmit={handleSubmitReset(onResetSubmit)}>
                {/* Password */}
                <Input
                  label="New Password"
                  type="password"
                  id="newPassword"
                  placeholder="Create a strong password"
                  register={registerReset('password')}
                  error={errorsReset.password?.message}
                  showPasswordToggle
                />

                {/* Confirm Password */}
                <Input
                  label="Confirm Password"
                  type="password"
                  id="confirmPassword"
                  placeholder="Inter your confirmed password"
                  register={registerReset('confirmPassword')}
                  error={errorsReset.confirmPassword?.message}
                  showPasswordToggle
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  title="Update Password"
                  isLoading={isLoading}
                  loadingText="Resetting Password"
                  className="mt-4"
                >
                  Reset Password
                </Button>
              </form>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {currentStep === 'success' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              {/* Success Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 rounded-full bg-[#059669] flex items-center justify-center">
                  <CheckCircle className="w-14 h-14 text-white" />
                </div>
              </div>

              {/* Title */}
              <h2 className="text-[2rem] font-semibold text-[#1F2937] mb-3">
                Password Reset Successful
              </h2>

              {/* Subtext */}
              <p className="text-[#6B7280] text-base leading-relaxed mb-8">
                Your password has been successfully reset.<br />
                You can now log in with your new password.
              </p>

              {/* Go to Login Button */}
              <Button
                onClick={handleGoToLogin}
                title="Return to Login"
              >
                Go to Login
              </Button>
            </motion.div>
          )}
        </div>
      </div>

      <RightSide />
    </div>
  );
}