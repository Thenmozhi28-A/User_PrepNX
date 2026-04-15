import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useRegisterMutation, useGetPricePlansQuery, useLoginMutation } from '../api/authApi';
import { useAuth } from '../app/context/AuthContext';
import RightSide from '../app/components/ui/RightSide';
import Button from '../app/components/Button';

interface Plan {
  id: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  includes: string;
  recommended?: boolean;
}

const plans: Plan[] = [
  {
    id: 'individual',
    name: 'Individual',
    price: '30',
    duration: '30 DAYS ACCESS',
    features: ['Standard Support', '1 User', 'Access to all courses'],
    includes: 'Bundle Access',
    recommended: true,
  },
  {
    id: 'individual-pro',
    name: 'Individual pro',
    price: '111',
    duration: '30 DAYS ACCESS',
    features: ['Individual usage across platform'],
    includes: 'Bundle Access',
  },
  {
    id: 'individual-free',
    name: 'Individual free trial plan',
    price: '0',
    duration: '30 DAYS ACCESS',
    features: ['3-day trial access'],
    includes: 'Bundle Access',
    recommended: true,
  },
];

export default function ChoosePlan() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const { login: contextLogin } = useAuth();
  const [register, { isLoading: isRegistering }] = useRegisterMutation();
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();
  const { data: plansData } = useGetPricePlansQuery();

  const handleCompleteRegistration = async () => {
    if (!selectedPlan || !plansData?.data) return;

    // Find the backend plan ID by name matching
    const backendPlan = plansData.data.find((p: any) => {
      if (selectedPlan === 'individual') return p.name === 'Individual';
      if (selectedPlan === 'individual-pro') return p.name === 'Individual pro';
      if (selectedPlan === 'individual-free') return p.name === 'Individual free trial plan';
      return false;
    });

    if (!backendPlan) {
      toast.error('Selected price plan is not available on the server.');
      return;
    }

    const signupDataStr = localStorage.getItem('signupData');
    if (!signupDataStr) {
      toast.error('Sign-up data not found. Please start over.');
      navigate('/signin');
      return;
    }

    try {
      const signupData = JSON.parse(signupDataStr);
      const result = await register({
        ...signupData,
        pricePlanId: backendPlan.id
      }).unwrap();

      if (result.statusCode === 200) {
        toast.success('Registration successful! Logging you in...');
        
        // Auto-login after registration
        try {
          const loginResult = await login({
            identifier: signupData.email,
            password: signupData.password
          }).unwrap();

          if (loginResult.statusCode === 200) {
            contextLogin(loginResult.data);
            localStorage.removeItem('signupData');
            toast.success('Welcome to PrepNX!');
            navigate('/onboarding');
          } else {
            // Fallback if login fails
            localStorage.removeItem('signupData');
            navigate('/login');
          }
        } catch (loginErr) {
          console.error('Auto-login failed:', loginErr);
          localStorage.removeItem('signupData');
          navigate('/login');
        }
      } else {
        toast.error(result.message || 'Registration failed');
      }
    } catch (err: any) {
      toast.error(err.data?.message || 'An error occurred during registration');
    }
  };

  return (
    <div className="flex min-h-screen bg-white overflow-y-auto scrollbar-hide">
      {/* Left Side */}
      <div className="w-1/2 flex items-center justify-center px-12 py-8 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[520px]"
        >
          {/* Logo */}
          <div className="mb-4">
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

          {/* Back button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#2463EB] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to details</span>
          </button>

          {/* Title */}
          <div className="mb-4">
            <h1 className="text-xl font-semibold text-[#1F2937] mb-2 leading-tight">
              Choose Your Plan
            </h1>
            <p className="text-[#6B7280] text-sm">
              Select a plan that works best for your needs.
            </p>
          </div>

          {/* Plan Cards */}
          <div className="space-y-4 mb-4">
            {plans.map((plan) => (
              <div
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative p-4 rounded-2xl border-2 transition-all cursor-pointer group ${selectedPlan === plan.id
                  ? 'border-[#2463EB] bg-[#F8FAFF]'
                  : 'border-[#F3F4F6] hover:border-[#E5E7EB] bg-white'
                  }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-3 right-6 px-3 py-1 bg-[#2463EB] text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-sm">
                    Recommended
                  </div>
                )}

                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className={`text-xl font-semibold mb-1 ${selectedPlan === plan.id ? 'text-[#2463EB]' : 'text-[#1F2937]'}`}>
                      {plan.name}
                    </h3>
                    <p className="text-[10px] text-[#9CA3AF] font-bold tracking-widest">
                      {plan.duration}
                    </p>
                  </div>
                  <div className="text-2xl font-bold text-[#1F2937]">
                    ₹{plan.price}
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-[13px] text-[#4B5563]">
                      <Check className="w-4 h-4 text-[#10B981]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#EEF2FF] flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">Includes :</span>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-[#F3F4F6] rounded-full">
                    <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center text-[10px] font-bold text-[#2463EB]">N</div>
                    <span className="text-xs font-semibold text-[#2463EB]">{plan.includes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <Button
            onClick={handleCompleteRegistration}
            disabled={!selectedPlan}
            isLoading={isRegistering || isLoggingIn}
            loadingText={isRegistering ? "Completing Registration" : "Logging in..."}
            className={`w-full py-4 text-lg font-semibold transition-all duration-300 ${selectedPlan
              ? 'opacity-100 shadow-lg shadow-blue-200'
              : 'opacity-50 grayscale'
              }`}
          >
            Complete Registration
          </Button>

          {/* Footer Link */}
          <p className="text-center mt-4 text-sm text-[#6B7280]">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-[#2463EB] font-bold hover:underline"
            >
              Log in here
            </button>
          </p>
        </motion.div>
      </div>

      {/* Right Side */}
      <RightSide />
    </div>
  );
}
