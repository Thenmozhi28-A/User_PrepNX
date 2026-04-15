import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useUpdateUserInterestMutation } from "../../api/authApi";

type OnboardingStep = 1 | 2 | 3 | 4;

interface Question {
  id: number;
  question: string;
  description: string;
  options: {
    id: string;
    label: string;
    icon: string;
  }[];
}

export default function Onboarding() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>(1);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isAnimating, setIsAnimating] = useState(false);
  const [updateUserInterest, { isLoading: isUpdating }] = useUpdateUserInterestMutation();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  // Mock user data replaced by context
  const userData = {
    name: user?.name || "User",
    email: user?.email || "",
    initials: initials,
  };


  // Onboarding questions
  const questions: Question[] = [
    {
      id: 1,
      question: "What's your current preparation stage?",
      description:
        "Help us understand where you are in your UPSC journey",
      options: [
        {
          id: "beginner",
          label: "Just Starting Out",
          icon: "🌱",
        },
        {
          id: "learning",
          label: "Learning Basics",
          icon: "📚",
        },
        {
          id: "preparing",
          label: "Active Preparation",
          icon: "💪",
        },
        { id: "advanced", label: "Advanced Stage", icon: "🎯" },
        { id: "revision", label: "Revision Phase", icon: "🔄" },
      ],
    },
    {
      id: 2,
      question: "Which exam are you preparing for?",
      description: "Choose your primary target examination",
      options: [
        {
          id: "upsc-cse",
          label: "UPSC Civil Services",
          icon: "🏛️",
        },
        { id: "state-pcs", label: "State PCS", icon: "🏢" },
        { id: "ias", label: "IAS (Admin)", icon: "⚖️" },
        { id: "ips", label: "IPS (Police)", icon: "👮" },
        { id: "ifs", label: "IFS (Foreign)", icon: "🌍" },
        { id: "other", label: "Other Services", icon: "📋" },
      ],
    },
    {
      id: 3,
      question: "What's your preferred learning style?",
      description:
        "We'll personalize your experience based on this",
      options: [
        { id: "visual", label: "Visual Learning", icon: "👁️" },
        { id: "reading", label: "Reading & Notes", icon: "📖" },
        { id: "practice", label: "Practice Tests", icon: "✍️" },
        {
          id: "interactive",
          label: "Interactive AI",
          icon: "🤖",
        },
        { id: "video", label: "Video Lectures", icon: "🎥" },
        { id: "mixed", label: "Mixed Approach", icon: "🎨" },
      ],
    },
    {
      id: 4,
      question: "What are your primary focus areas?",
      description:
        "Select the areas you want to prioritize (you can select multiple)",
      options: [
        { id: "prelims", label: "Prelims GS", icon: "📝" },
        { id: "mains", label: "Mains Preparation", icon: "📄" },
        {
          id: "optional",
          label: "Optional Subject",
          icon: "📚",
        },
        {
          id: "current-affairs",
          label: "Current Affairs",
          icon: "📰",
        },
        { id: "essay", label: "Essay Writing", icon: "✒️" },
        {
          id: "answer-writing",
          label: "Answer Writing",
          icon: "📋",
        },
      ],
    },
  ];

  const currentQuestion = questions[currentStep - 1];
  const isLastQuestion = currentStep === 4;
  const canProceed = selectedAnswers[currentStep] !== undefined;

  // Handle option selection
  const handleOptionSelect = (optionId: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentStep]: optionId,
    });
  };

  const getSelectedLabel = (step: number, optionId: string) => {
    const question = questions.find((q) => q.id === step);
    const option = question?.options.find((o) => o.id === optionId);
    return option?.label || "";
  };

  // Handle next button
  const handleNext = async () => {
    if (!canProceed || isAnimating || isUpdating) return;

    if (isLastQuestion) {
      try {
        const payload = {
          currentPreparationStage: getSelectedLabel(1, selectedAnswers[1]),
          examAreYouPreparing: getSelectedLabel(2, selectedAnswers[2]),
          preferredLearningStyle: getSelectedLabel(3, selectedAnswers[3]),
          primaryFocusAreas: getSelectedLabel(4, selectedAnswers[4]),
        };
        await updateUserInterest(payload).unwrap();
        navigate("/dashboard");
      } catch (error) {
        console.error("Failed to update interests:", error);
        // Still navigate to dashboard for now as fallback
        navigate("/dashboard");
      }
      return;
    }

    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep((prev) => (prev + 1) as OnboardingStep);
      setIsAnimating(false);
    }, 300);
  };

  // Handle skip
  const handleSkip = async () => {
    if (isAnimating || isUpdating) return;

    if (isLastQuestion) {
      try {
        const payload = {
          currentPreparationStage: selectedAnswers[1] ? getSelectedLabel(1, selectedAnswers[1]) : "",
          examAreYouPreparing: selectedAnswers[2] ? getSelectedLabel(2, selectedAnswers[2]) : "",
          preferredLearningStyle: selectedAnswers[3] ? getSelectedLabel(3, selectedAnswers[3]) : "",
          primaryFocusAreas: selectedAnswers[4] ? getSelectedLabel(4, selectedAnswers[4]) : "",
        };
        await updateUserInterest(payload).unwrap();
        navigate("/dashboard");
      } catch (error) {
        console.error("Failed to update interests:", error);
        navigate("/dashboard");
      }
      return;
    }

    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep((prev) => (prev + 1) as OnboardingStep);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Light Background Circles in Corners */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#EEF2FF]/40 to-transparent blur-3xl" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-[#E0E7FF]/40 to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#DBEAFE]/40 to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-[#DBEAFE]/40 to-transparent blur-3xl" />

      {/* Main Content with 52px padding */}
      <div className="relative z-10 p-[52px] min-h-screen flex flex-col">
        {/* Top Section */}
        <div className="flex items-center justify-between mb-10">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
              <span className="text-white text-xl font-semibold">
                P
              </span>
            </div>
            <div className="text-[32px] font-semibold">
              <span className="bg-gradient-to-r from-[#2463EB] to-[#1E40AF] bg-clip-text text-transparent">Prep</span>
              <span className="text-[#1F2937]">NX</span>
            </div>
          </motion.div>

          {/* User Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
              <span className="text-white font-semibold text-lg">
                {userData.initials}
              </span>
            </div>
            <div className="text-left">
              <div className="text-[#1F2937] font-semibold text-base">
                {userData.name}
              </div>
              <div className="text-[#6B7280] text-sm">
                {userData.email}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center"
        >
          {[1, 2, 3, 4].map((step) => {
            const isActive = currentStep === step;
            const isCompleted = currentStep > step;

            return (
              <div
                key={step}
                className="flex items-center gap-2"
              >
                <motion.div
                  initial={false}
                  animate={{
                    scale: isActive ? 1 : 0.85,
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  {/* Outer ring for active step */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[#2463EB]"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ scale: 1.4, opacity: 0 }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    />
                  )}

                  <motion.div
                    initial={false}
                    animate={{
                      backgroundColor:
                        isCompleted || isActive
                          ? "#2463EB"
                          : "#E5E7EB",
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative w-12 h-12 rounded-full flex items-center justify-center"
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    ) : (
                      <span
                        className={`font-semibold text-base ${isActive || isCompleted ? "text-white" : "text-[#9CA3AF]"}`}
                      >
                        {step}
                      </span>
                    )}
                  </motion.div>
                </motion.div>

                {step < 4 && (
                  <div className="w-20 h-1 rounded-full bg-[#E5E7EB] overflow-hidden">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{
                        width:
                          currentStep > step ? "100%" : "0%",
                      }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-[#2463EB]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Question Section */}
        <div className="flex-1 flex flex-col items-start justify-center max-w-4xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {/* Question */}
              <div className="text-center mb-12">
                <motion.h2
                  className="text-[2.5rem] font-semibold text-[#1F2937] mb-4 leading-tight"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {currentQuestion.question}
                </motion.h2>
                <motion.p
                  className="text-[#6B7280] text-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {currentQuestion.description}
                </motion.p>
              </div>

              {/* Options */}
              <motion.div
                className="grid grid-cols-3 gap-4 mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {currentQuestion.options.map(
                  (option, index) => {
                    const isSelected =
                      selectedAnswers[currentStep] ===
                      option.id;

                    return (
                      <motion.button
                        key={option.id}
                        onClick={() =>
                          handleOptionSelect(option.id)
                        }
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`relative p-6 rounded-2xl border transition-all duration-300 ${isSelected
                          ? "border-[#2463EB] bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF]"
                          : "border-[#E5E7EB] bg-white hover:border-[#2463EB]/50 hover:bg-[#F9FAFB]"
                          }`}
                      >
                        {/* Check Icon */}
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3"
                          >
                            <div className="w-6 h-6 rounded-full bg-[#2463EB] flex items-center justify-center">
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </div>
                          </motion.div>
                        )}

                        {/* Icon */}
                        <div className="text-4xl mb-3">
                          {option.icon}
                        </div>

                        {/* Label */}
                        <div
                          className={`font-semibold text-base ${isSelected
                            ? "text-[#2463EB]"
                            : "text-[#1F2937]"
                            }`}
                        >
                          {option.label}
                        </div>
                      </motion.button>
                    );
                  },
                )}
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                className="flex items-center justify-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <button
                  onClick={handleSkip}
                  disabled={isAnimating || isUpdating}
                  className="px-8 py-3.5 rounded-lg border border-[#E5E7EB] text-[#6B7280] font-medium hover:bg-[#F9FAFB] hover:border-[#2463EB]/50 hover:text-[#2463EB] transition-all disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px] flex items-center justify-center"
                >
                  {isLastQuestion && isUpdating ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Skip"
                  )}
                </button>

                <button
                  onClick={handleNext}
                  disabled={!canProceed || isAnimating || isUpdating}
                  className="px-12 py-3.5 rounded-lg bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-medium hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all disabled:opacity-50 disabled:cursor-not-allowed min-w-[160px] flex items-center justify-center"
                >
                  {isLastQuestion && isUpdating ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    isLastQuestion ? "Continue" : "Next"
                  )}
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}