import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  BarChart3,
  Loader2,
  Trophy,
  RotateCcw,
  Eye,
  TrendingUp,
} from "lucide-react";
import svgPaths from "../../imports/svg-ysefmg6xha";
import { useState } from "react";

interface Question {
  id: number;
  question: string;
  tags: string[];
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
}

interface PracticeModeUIProps {
  mockQuestions: Question[];
  currentQuestion: number;
  setCurrentQuestion: (index: number) => void;
  answeredQuestions: Record<number, { answer: string; isCorrect: boolean }>;
  setAnsweredQuestions: (value: Record<number, { answer: string; isCorrect: boolean }>) => void;
  selectedAnswer: string | null;
  setSelectedAnswer: (value: string | null) => void;
  bookmarkedQuestions: number[];
  setBookmarkedQuestions: (value: number[]) => void;
  onBackToSearch: () => void;
}

export default function PracticeModeUI({
  mockQuestions,
  currentQuestion,
  setCurrentQuestion,
  answeredQuestions,
  setAnsweredQuestions,
  selectedAnswer,
  setSelectedAnswer,
  bookmarkedQuestions,
  setBookmarkedQuestions,
  onBackToSearch,
}: PracticeModeUIProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  const currentQ = mockQuestions[currentQuestion];
  const totalQuestions = mockQuestions.length;
  const attemptedCount = Object.keys(answeredQuestions).length;
  const correctCount = Object.values(answeredQuestions).filter(
    (a) => a.isCorrect
  ).length;
  const wrongCount = attemptedCount - correctCount;
  const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
  const score = correctCount * 10; // 10 points per correct answer
  const correctPercentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const wrongPercentage = totalQuestions > 0 ? Math.round((wrongCount / totalQuestions) * 100) : 0;

  const handleAnswerSelect = (optionId: string) => {
    if (!answeredQuestions[currentQuestion]) {
      const isCorrect = optionId === currentQ.correctAnswer;
      setSelectedAnswer(optionId);
      setAnsweredQuestions({
        ...answeredQuestions,
        [currentQuestion]: { answer: optionId, isCorrect },
      });
    }
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(
        answeredQuestions[currentQuestion + 1]?.answer || null
      );
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(
        answeredQuestions[currentQuestion - 1]?.answer || null
      );
    }
  };

  const handleQuestionJump = (index: number) => {
    setCurrentQuestion(index);
    setSelectedAnswer(answeredQuestions[index]?.answer || null);
  };

  const toggleBookmark = () => {
    if (bookmarkedQuestions.includes(currentQuestion)) {
      setBookmarkedQuestions(
        bookmarkedQuestions.filter((q) => q !== currentQuestion)
      );
    } else {
      setBookmarkedQuestions([...bookmarkedQuestions, currentQuestion]);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setShowResults(true);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleReviewAnswers = () => {
    setShowResults(false);
    setCurrentQuestion(0);
  };

  const handleNewPractice = () => {
    onBackToSearch();
  };

  // Results Page
  if (showResults) {
    return (
      <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden flex items-center justify-center p-8">
        <div className="w-full max-w-4xl animate-fadeIn">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2463EB] to-[#1E40AF] rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                <Trophy className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-semibold text-[#1F2937] mb-2">
              Test Completed!
            </h1>
            <p className="text-[#6B7280] text-base">
              Great job! Here's your performance summary
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {/* Accuracy Card */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 relative overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#2463EB]/10 to-transparent rounded-full -mr-16 -mt-16" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE] flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[#2463EB]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Accuracy</p>
                    <h3 className="text-3xl font-bold text-[#2463EB]">
                      {accuracy}%
                    </h3>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-full transition-all duration-1000"
                    style={{ width: `${accuracy}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Score Card */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 relative overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#F59E0B]/10 to-transparent rounded-full -mr-16 -mt-16" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Score</p>
                    <h3 className="text-3xl font-bold text-[#F59E0B]">
                      {score}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[#9CA3AF]">
                  Out of {totalQuestions * 10} points
                </p>
              </div>
            </div>

            {/* Correct Answers Card */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#D1FAE5] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm text-[#6B7280]">Correct Answers</p>
                    <h3 className="text-2xl font-bold text-[#10B981]">
                      {correctCount}
                    </h3>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#D1FAE5] flex items-center justify-center">
                  <span className="text-xs font-semibold text-[#10B981]">
                    {correctPercentage}%
                  </span>
                </div>
              </div>
            </div>

            {/* Wrong Answers Card */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#FEE2E2] flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-[#EF4444]" />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm text-[#6B7280]">Wrong Answers</p>
                    <h3 className="text-2xl font-bold text-[#EF4444]">
                      {wrongCount}
                    </h3>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#FEE2E2] flex items-center justify-center">
                  <span className="text-xs font-semibold text-[#EF4444]">
                    {wrongPercentage}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              title="Review Answers"
              onClick={handleReviewAnswers}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-[#1F2937] font-semibold hover:border-[#2463EB] hover:text-[#2463EB] hover:bg-white transition-all"
            >
              <Eye className="w-5 h-5" />
              Review Answers
            </button>
            <button
              title="New Practice"
              onClick={handleNewPractice}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              New Practice
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Loading State
  if (isSubmitting) {
    return (
      <div className="h-full rounded-3xl bg-[#F9FAFB] overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-[#2463EB] animate-spin mx-auto mb-4" />
          <p className="text-lg font-semibold text-[#1F2937]">
            Calculating Results...
          </p>
          <p className="text-sm text-[#6B7280] mt-1">
            Please wait while we analyze your performance
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full rounded-3xl bg-[#F9FAFB] overflow-hidden flex flex-col">
      {/* Top Progress Bar */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="h-2 bg-[#E5E7EB]">
          <div
            className="h-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] transition-all duration-300"
            style={{
              width: `${((currentQuestion + 1) / totalQuestions) * 100}%`,
            }}
          />
        </div>
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              title="Back to Filters"
              onClick={onBackToSearch}
              className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] px-4 py-2.5 hover:bg-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <path
                    d={svgPaths.p203476e0}
                    stroke="#6B7280"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                  <path
                    d="M12.6667 8H3.33333"
                    stroke="#6B7280"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.33333"
                  />
                </svg>
                <span className="text-sm font-medium text-[#6B7280]">
                  Back to Filters
                </span>
              </div>
            </button>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-sm">
            <span className="font-semibold text-[#1F2937]">
              Question {currentQuestion + 1}
            </span>
            <span className="text-[#6B7280]"> of {totalQuestions}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              title={bookmarkedQuestions.includes(currentQuestion) ? "Unbookmark" : "Bookmark"}
              onClick={toggleBookmark}
              className={`p-2 rounded-lg transition-colors ${
                bookmarkedQuestions.includes(currentQuestion)
                  ? "bg-[#FEF3C7] text-[#F59E0B]"
                  : "bg-[#F9FAFB] text-[#6B7280] hover:bg-[#F3F4F6]"
              }`}
            >
              <Bookmark
                className={`w-5 h-5 ${
                  bookmarkedQuestions.includes(currentQuestion)
                    ? "fill-current"
                    : ""
                }`}
              />
            </button>
            <button
              title="End Practice"
              onClick={handleSubmit}
              className="px-4 py-2 rounded-lg bg-[#FEE2E2] text-[#EF4444] font-medium text-sm hover:bg-[#FECACA] transition-colors"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "End Test"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-6 p-6 overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-80 flex flex-col gap-4 flex-shrink-0">
          {/* Statistics Card */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-[#2463EB]" />
              <h3 className="font-semibold text-[#1F2937]">Statistics</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Total</span>
                <span className="text-sm font-semibold text-[#1F2937]">
                  {totalQuestions}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Attempted</span>
                <span className="text-sm font-semibold text-[#2463EB]">
                  {attemptedCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Correct</span>
                <span className="text-sm font-semibold text-[#10B981]">
                  {correctCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Bookmarked</span>
                <span className="text-sm font-semibold text-[#F59E0B]">
                  {bookmarkedQuestions.length}
                </span>
              </div>
            </div>
          </div>

          {/* Question Navigation */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 flex-1 overflow-y-auto scrollbar-hide">
            <h3 className="font-semibold text-[#1F2937] mb-4">Questions</h3>
            <div className="grid grid-cols-5 gap-2">
              {mockQuestions.map((_, index) => {
                const isAnswered = answeredQuestions[index];
                const isCurrent = index === currentQuestion;
                const isBookmarked = bookmarkedQuestions.includes(index);

                return (
                  <button
                    key={index}
                    title={`Go to Question ${index + 1}`}
                    onClick={() => handleQuestionJump(index)}
                    className={`relative aspect-square rounded-lg font-medium text-sm transition-all ${
                      isCurrent
                        ? "bg-[#2463EB] text-white ring-2 ring-[#2463EB] ring-offset-2"
                        : isAnswered
                        ? isAnswered.isCorrect
                          ? "bg-[#D1FAE5] text-[#10B981] hover:bg-[#A7F3D0]"
                          : "bg-[#FEE2E2] text-[#EF4444] hover:bg-[#FECACA]"
                        : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
                    }`}
                  >
                    {index + 1}
                    {isBookmarked && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#F59E0B]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-5 pt-5 border-t border-[#E5E7EB] space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 rounded bg-[#2463EB]" />
                <span className="text-[#6B7280]">Current</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 rounded bg-[#D1FAE5]" />
                <span className="text-[#6B7280]">Correct</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 rounded bg-[#FEE2E2]" />
                <span className="text-[#6B7280]">Incorrect</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 rounded bg-[#F3F4F6]" />
                <span className="text-[#6B7280]">Unattempted</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col gap-6 overflow-y-auto scrollbar-hide">
          {/* Question Card */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {currentQ.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#EEF2FF] text-[#2463EB]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Question Text */}
            <h2 className="text-lg font-semibold text-[#1F2937] mb-6 leading-relaxed">
              {currentQ.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((option) => {
                const isSelected = selectedAnswer === option.id;
                const isAnswered = answeredQuestions[currentQuestion];
                const isCorrect = option.id === currentQ.correctAnswer;
                const showResult = isAnswered;

                return (
                  <button
                    key={option.id}
                    title={`Select Option ${option.id}: ${option.text}`}
                    onClick={() => handleAnswerSelect(option.id)}
                    disabled={!!isAnswered}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      showResult
                        ? isCorrect
                          ? "bg-[#D1FAE5] border-[#10B981]"
                          : isSelected
                          ? "bg-[#FEE2E2] border-[#EF4444]"
                          : "bg-white border-[#E5E7EB]"
                        : isSelected
                        ? "bg-[#EEF2FF] border-[#2463EB]"
                        : "bg-white border-[#E5E7EB] hover:border-[#BFDBFE] hover:bg-[#F9FAFB]"
                    } ${isAnswered ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-semibold ${
                          showResult
                            ? isCorrect
                              ? "bg-[#10B981] text-white"
                              : isSelected
                              ? "bg-[#EF4444] text-white"
                              : "bg-[#F3F4F6] text-[#6B7280]"
                            : isSelected
                            ? "bg-[#2463EB] text-white"
                            : "bg-[#F3F4F6] text-[#6B7280]"
                        }`}
                      >
                        {showResult && isCorrect ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : showResult && isSelected ? (
                          <XCircle className="w-5 h-5" />
                        ) : (
                          option.id
                        )}
                      </div>
                      <span
                        className={`flex-1 ${
                          showResult
                            ? isCorrect
                              ? "text-[#065F46] font-medium"
                              : isSelected
                              ? "text-[#991B1B] font-medium"
                              : "text-[#6B7280]"
                            : isSelected
                            ? "text-[#1F2937] font-medium"
                            : "text-[#1F2937]"
                        }`}
                      >
                        {option.text}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation Card */}
          {answeredQuestions[currentQuestion] && (
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 animate-slideUp">
              <div className="flex items-start gap-3">
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                    answeredQuestions[currentQuestion].isCorrect
                      ? "bg-[#D1FAE5]"
                      : "bg-[#FEE2E2]"
                  }`}
                >
                  {answeredQuestions[currentQuestion].isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
                  ) : (
                    <AlertCircle className="w-6 h-6 text-[#EF4444]" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[#1F2937] mb-2">
                    {answeredQuestions[currentQuestion].isCorrect
                      ? "Correct Answer!"
                      : `Correct Answer: ${currentQ.correctAnswer}. ${
                          currentQ.options.find(
                            (opt) => opt.id === currentQ.correctAnswer
                          )?.text
                        }`}
                  </h4>
                  <p className="text-sm text-[#6B7280] leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pb-6">
            <button
              title="Previous Question"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border-2 border-[#E5E7EB] text-[#1F2937] font-medium hover:border-[#2463EB] hover:text-[#2463EB] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[#E5E7EB] disabled:hover:text-[#1F2937] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <div className="text-sm text-[#6B7280] font-medium">
              {currentQuestion + 1} / {totalQuestions}
            </div>

            {currentQuestion === totalQuestions - 1 ? (
              <button
                title="Submit Practice"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] text-white font-medium hover:from-[#059669] hover:to-[#047857] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Practice
                    <CheckCircle2 className="w-5 h-5" />
                  </>
                )}
              </button>
            ) : (
              <button
                title="Next Question"
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-medium hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}