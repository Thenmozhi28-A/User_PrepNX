import { useAuth } from '../app/context/AuthContext';
import { useLoginMutation } from '../api/authApi';
import { loginSchema } from '../yup/Schema';
import RightSide from '../app/components/ui/RightSide';
import Input from '../app/components/Input';
import Button from '../app/components/Button';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const { login: contextLogin } = useAuth();
  const [login, { isLoading }] = useLoginMutation();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(loginSchema)
  });

  const onLoginSubmit = async (data: any) => {
    try {
      const result = await login({
        identifier: data.email,
        password: data.password
      }).unwrap();

      if (result.statusCode === 200) {
        toast.success('Login successful! Welcome back.');
        contextLogin(result.data);

        // Check if user is new or has completed onboarding
        const hasCompletedOnboarding =
          result.data.userInterests &&
          result.data.userInterests.currentPreparationStage &&
          result.data.userInterests.currentPreparationStage !== "";

        if (hasCompletedOnboarding) {
          navigate('/dashboard');
        } else {
          navigate('/onboarding');
        }
      } else {
        toast.error(result.message || 'Login failed');
      }
    } catch (err: any) {
      toast.error(err.data?.message || 'Invalid email or password');
    }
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

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-[2.5rem] font-semibold text-[#1F2937] mb-3 leading-tight">
              Welcome Back
            </h1>
            <p className="text-[#6B7280] text-lg leading-relaxed">
              Continue your UPSC preparation journey with PrepNX
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit(onLoginSubmit)}>
            {/* Email */}
            <Input
              label="Email Address"
              type="email"
              id="email"
              placeholder="Enter your email"
              register={register('email')}
              error={errors.email?.message}
            />

            {/* Password */}
            <Input
              label="Password"
              type="password"
              id="password"
              placeholder="Enter your password"
              register={register('password')}
              error={errors.password?.message}
              showPasswordToggle
            />

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                type="button"
                title="Reset Password"
                onClick={() => navigate('/forgot-password')}
                className="text-sm text-[#2463EB] font-medium hover:text-[#1E40AF] transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              title="Login to Account"
              isLoading={isLoading}
              loadingText="Logging in"
              className="mt-4"
            >
              Login
            </Button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center mt-6 text-[#6B7280]">
            Don&#39;t have an account?{' '}
            <button
              title="Navigate to Sign Up"
              onClick={() => navigate('/signin')}
              className="text-[#2463EB] font-medium hover:text-[#1E40AF] transition-colors"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>

      <RightSide />
    </div>
  );
}