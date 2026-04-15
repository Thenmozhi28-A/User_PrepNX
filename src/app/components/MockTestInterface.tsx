import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Clock,
  Pause,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export default function MockTestInterface() {
  const navigate = useNavigate();
  const { testId } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(7200); // 120 minutes in seconds
  const [isPaused, setIsPaused] = useState(false);
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);

  const totalQuestions = 100;
  const testName = `Mock Test ${testId}`;

  // Timer countdown
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Auto-submit when time runs out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Format time as HH:MM:SS
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Get question status
  const getQuestionStatus = (qNum: number) => {
    if (qNum === currentQuestion) return "current";
    if (answeredQuestions.includes(qNum)) return "answered";
    return "not-visited";
  };

  // Mock question data
  const currentQuestionData = {
    question: `What is the primary objective of the National Food Security Act, 2013?`,
    options: [
      "To provide subsidized food grains to targeted beneficiaries under the Targeted Public Distribution System",
      "To ensure food and nutritional security for all citizens through legal entitlement",
      "To promote organic farming and sustainable agricultural practices",
      "To regulate food prices and prevent hoarding and black marketing",
    ],
  };

  const handleNext = () => {
    if (selectedOption && !answeredQuestions.includes(currentQuestion)) {
      setAnsweredQuestions([...answeredQuestions, currentQuestion]);
    }
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(null);
    }
  };

  const handleQuestionClick = (qNum: number) => {
    if (selectedOption && !answeredQuestions.includes(currentQuestion)) {
      setAnsweredQuestions([...answeredQuestions, currentQuestion]);
    }
    setCurrentQuestion(qNum);
    setSelectedOption(null);
  };

  const handleExit = () => {
    setShowExitConfirmation(true);
  };



  const handleCancelExit = () => {
    setShowExitConfirmation(false);
  };

  const handlePauseAndGoBack = () => {
    setIsPaused(true);
    // Save paused state to localStorage
    localStorage.setItem(`mockTest_${testId}_paused`, 'true');
    setTimeout(() => {
      navigate("/dashboard", { state: { activeMenu: "mock-test" } });
    }, 300);
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Hide scrollbar CSS */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-r from-[#F9FAFB] via-white to-[#F9FAFB] border-b border-[#E5E7EB] px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div>
            <h1 className="text-xl font-bold text-[#1F2937] mb-1">
              {testName}
            </h1>
            <p className="text-sm text-[#6B7280]">
              Question {currentQuestion} of {totalQuestions}
            </p>
          </div>

          {/* Center - Timer and Pause */}
          <div className="flex items-center gap-3">
            {/* Timer */}
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FEF3C7] border border-[#FDE047]">
              <Clock className="w-5 h-5 text-[#F59E0B]" />
              <span className="font-bold text-[#92400E]">
                {formatTime(timeRemaining)}
              </span>
            </div>

            {/* Pause Button */}
            <button
              onClick={() => setIsPaused(!isPaused)}
              title={isPaused ? "Resume Test" : "Pause Test"}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isPaused
                  ? "bg-gradient-to-r from-[#10B981] to-[#059669] text-white"
                  : "bg-[#DBEAFE] text-[#1E40AF] hover:bg-[#BFDBFE]"
              }`}
            >
              <Pause className="w-4 h-4" />
              {isPaused ? "Resume" : "Pause"}
            </button>
          </div>

          {/* Right - Back Button */}
          <button
            onClick={handleExit}
            title="Exit Mock Test"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F3F4F6] text-[#1F2937] text-sm font-semibold hover:bg-[#E5E7EB] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </div>

      {/* Main Content - 3:9 Grid */}
      <div className="flex-1 grid grid-cols-12 overflow-hidden">
        {/* Left Side - 3 columns */}
        <div className="col-span-3 border-r border-[#E5E7EB] p-6 overflow-y-auto hide-scrollbar">
          {/* Progress */}
          <div className="mb-6 p-4 rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE]">
            <h3 className="text-sm font-semibold text-[#1F2937] mb-2">
              Progress
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-[#2463EB]">
                {answeredQuestions.length}
              </span>
              <span className="text-lg text-[#6B7280]">/ {totalQuestions}</span>
            </div>
            <p className="text-xs text-[#6B7280] mt-1">Questions Answered</p>
          </div>

          {/* Question Grid */}
          <div className="mb-6">
            <div className="grid grid-cols-10 gap-2">
              {Array.from({ length: totalQuestions }, (_, i) => i + 1).map(
                (qNum) => {
                  const status = getQuestionStatus(qNum);
                  return (
                    <button
                      key={qNum}
                      title={`Go to Question ${qNum}`}
                      onClick={() => handleQuestionClick(qNum)}
                      className={`
                        aspect-square rounded text-[10px] font-semibold transition-all
                        ${
                          status === "current"
                            ? "bg-gradient-to-br from-[#2463EB] to-[#1E40AF] text-white ring-1 ring-[#2463EB] ring-offset-1"
                            : status === "answered"
                            ? "bg-[#D1FAE5] text-[#059669] hover:bg-[#A7F3D0]"
                            : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
                        }
                      `}
                    >
                      {qNum}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">
              Legend
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#2463EB] to-[#1E40AF]"></div>
                <span className="text-sm text-[#6B7280]">Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#D1FAE5]"></div>
                <span className="text-sm text-[#6B7280]">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#F3F4F6]"></div>
                <span className="text-sm text-[#6B7280]">Not Visited</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - 9 columns */}
        <div className="col-span-9 flex flex-col overflow-hidden bg-white">
          {/* Scrollable Question Area */}
          <div className="flex-1 overflow-y-auto p-8">
            {/* Question */}
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <div className="inline-block px-3 py-1 rounded-lg bg-[#EEF2FF] text-[#2463EB] text-xs font-semibold mb-4">
                  Question {currentQuestion}
                </div>
                <h2 className="text-xl font-semibold text-[#1F2937] leading-relaxed">
                  {currentQuestionData.question}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-4 mb-6">
                {currentQuestionData.options.map((option, index) => {
                  const optionLabel = String.fromCharCode(65 + index); // A, B, C, D
                  const isSelected = selectedOption === optionLabel;

                  return (
                    <button
                      key={index}
                      title={`Select Option ${optionLabel}`}
                      onClick={() => setSelectedOption(optionLabel)}
                      className={`
                        w-full text-left p-4 rounded-xl border-2 transition-all
                        ${
                          isSelected
                            ? "border-[#2463EB] bg-[#EEF2FF]"
                            : "border-[#E5E7EB] bg-white hover:border-[#D1D5DB] hover:bg-[#F9FAFB]"
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`
                          flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm
                          ${
                            isSelected
                              ? "bg-gradient-to-br from-[#2463EB] to-[#1E40AF] text-white"
                              : "bg-[#F3F4F6] text-[#6B7280]"
                          }
                        `}
                        >
                          {optionLabel}
                        </div>
                        <p className="flex-1 text-[#1F2937] pt-1">{option}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Buttons Below Options */}
              <div className="flex items-center justify-between pt-4 mt-5 border-t border-[#E5E7EB]">
                <button
                  onClick={handlePrevious}
                  title="Previous Question"
                  disabled={currentQuestion === 1}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#E5E7EB] text-[#1F2937] text-sm font-semibold hover:bg-[#F9FAFB] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                <button
                  onClick={handleNext}
                  title="Next Question"
                  disabled={currentQuestion === totalQuestions}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] text-white text-sm font-semibold hover:from-[#059669] hover:to-[#047857] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Submit Button */}
          <div className="sticky bottom-0 border-t border-[#E5E7EB] px-8 py-4 bg-white">
            <div className="max-w-4xl mx-auto">
              <button
                disabled
                title="Submit Test"
                className="w-full py-3.5 rounded-xl bg-[#D1D5DB] text-[#9CA3AF] font-bold text-sm cursor-not-allowed flex items-center justify-center gap-2 opacity-60"
              >
                <CheckCircle2 className="w-5 h-5" />
                Submit Test ({answeredQuestions.length}/{totalQuestions} Answered)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Modal */}
      {showExitConfirmation && (
        <div className="fixed inset-0 bg-black/5 flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FEF3C7] to-[#FDE047] flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-[#F59E0B]" />
              </div>
            </div>

            {/* Content */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-[#1F2937] mb-3">
                Exit Test?
              </h3>
              <p className="text-[#6B7280] leading-relaxed mb-4">
                Please pause the test before going back to ensure your progress
                is saved properly.
              </p>
              <p className="text-sm text-[#EF4444] font-semibold">
                ⚠️ Without pausing, your answers may not be saved!
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handlePauseAndGoBack}
                title="Pause and Return to Dashboard"
                className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-bold text-sm hover:from-[#1E40AF] hover:to-[#1E3A8A] transition-all flex items-center justify-center gap-2"
              >
                <Pause className="w-4 h-4" />
                Pause and Go Back
              </button>
              <button
                onClick={handleCancelExit}
                title="Return to Test"
                className="w-full px-6 py-3.5 rounded-xl bg-white border-2 border-[#E5E7EB] text-[#6B7280] font-semibold text-sm hover:bg-[#F9FAFB] hover:border-[#D1D5DB] transition-all"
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