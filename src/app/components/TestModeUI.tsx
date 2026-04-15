import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  BarChart3,
  Loader2,
  Trophy,
  RotateCcw,
  Eye,
  TrendingUp,
  Clock,
  Flag,
} from "lucide-react";
import svgPaths from "../../imports/svg-ysefmg6xha";
import { useState, useEffect } from "react";

interface Question {
  id: number;
  question: string;
  tags: string[];
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
}

interface TestModeUIProps {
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

export default function TestModeUI({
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
}: TestModeUIProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0); // in seconds
  const [isTimerRunning, setIsTimerRunning] = useState(true);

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

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && !showResults) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, showResults]);

  // Format time as HH:MM:SS
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Calculate average time per question
  const avgTimePerQuestion = attemptedCount > 0 
    ? Math.round(elapsedTime / attemptedCount) 
    : 0;

  const formatAvgTime = (seconds: number) => {
    if (seconds < 60) {
      return `${seconds}s`;
    }
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const handleAnswerSelect = (optionId: string) => {
    // In test mode, user can only select once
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
    setIsTimerRunning(false);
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

  const handleNewTest = () => {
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
              <div className="absolute inset-0 bg-gradient-to-br from-[#06B6D4] to-[#0891B2] rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#0891B2] flex items-center justify-center">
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
          <div className="grid grid-cols-3 gap-4 mb-6">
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

            {/* Total Time Spent Card */}
            <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6 relative overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#06B6D4]/10 to-transparent rounded-full -mr-16 -mt-16" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#CFFAFE] to-[#A5F3FC] flex items-center justify-center">
                    <Clock className="w-6 h-6 text-[#06B6D4]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Total Time</p>
                    <h3 className="text-2xl font-bold text-[#06B6D4]">
                      {formatTime(elapsedTime)}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[#9CA3AF]">
                  Avg Time/Q: {formatAvgTime(avgTimePerQuestion)}
                </p>
              </div>
            </div>
          </div>

          {/* Second Row - Correct/Wrong Answers */}
          <div className="grid grid-cols-2 gap-4 mb-8">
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
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-[#1F2937] font-semibold hover:border-[#06B6D4] hover:text-[#06B6D4] hover:bg-white transition-all"
            >
              <Eye className="w-5 h-5" />
              Review Answers
            </button>
            <button
              title="New Test"
              onClick={handleNewTest}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#0891B2] text-white font-semibold hover:from-[#0891B2] hover:to-[#0E7490] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <RotateCcw className="w-5 h-5" />
              New Test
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
          <Loader2 className="w-12 h-12 text-[#06B6D4] animate-spin mx-auto mb-4" />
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
            className="h-full bg-gradient-to-r from-[#06B6D4] to-[#0891B2] transition-all duration-300"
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
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-4">
            <div className="text-sm">
              <span className="font-semibold text-[#1F2937]">
                Question {currentQuestion + 1}
              </span>
              <span className="text-[#6B7280]"> of {totalQuestions}</span>
            </div>
            {/* Timer */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#ECFEFF] to-[#CFFAFE] border border-[#06B6D4]/30">
              <Clock className="w-4 h-4 text-[#06B6D4]"/>
              <span className="text-sm font-semibold text-[#06B6D4]">
                {formatTime(elapsedTime)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              title="Submit Test"
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#06B6D4] to-[#0891B2] text-white font-medium text-sm hover:from-[#0891B2] hover:to-[#0E7490] transition-all"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Submit Test"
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
              <BarChart3 className="w-5 h-5 text-[#06B6D4]" />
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
                <span className="text-sm font-semibold text-[#06B6D4]">
                  {attemptedCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Remaining</span>
                <span className="text-sm font-semibold text-[#F59E0B]">
                  {totalQuestions - attemptedCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Flagged</span>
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
                        ? "bg-[#06B6D4] text-white ring-2 ring-[#06B6D4] ring-offset-2"
                        : isAnswered
                        ? "bg-[#CFFAFE] text-[#06B6D4] hover:bg-[#A5F3FC]"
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
                <div className="w-4 h-4 rounded bg-[#06B6D4]"/>
                <span className="text-[#6B7280]">Current</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 rounded bg-[#CFFAFE]"/>
                <span className="text-[#6B7280]">Answered</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-4 h-4 rounded bg-[#F3F4F6]"/>
                <span className="text-[#6B7280]">Unanswered</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-[#F59E0B]"/>
                <span className="text-[#6B7280]">Flagged</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col gap-6 overflow-y-auto scrollbar-hide">
          {/* Question Card */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 relative">
            {/* Flag Button - Top Right */}
            <button
              title={bookmarkedQuestions.includes(currentQuestion) ? "Unflag Question" : "Flag Question"}
              onClick={toggleBookmark}
              className={`absolute top-4 right-4 p-2 rounded-lg transition-all ${
                bookmarkedQuestions.includes(currentQuestion)
                  ? "bg-[#FEF3C7] text-[#F59E0B] border-2 border-[#F59E0B]"
                  : "bg-[#F9FAFB] text-[#6B7280] border-2 border-[#E5E7EB] hover:bg-[#FEF3C7] hover:text-[#F59E0B] hover:border-[#F59E0B]"
              }`}
            >
              <Flag
                className={`w-5 h-5 ${
                  bookmarkedQuestions.includes(currentQuestion)
                    ? "fill-current"
                    : ""
                }`}
              />
            </button>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4 pr-16">
              {currentQ.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-[#ECFEFF] text-[#06B6D4]"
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

                return (
                  <button
                    key={option.id}
                    title={`Select Option ${option.id}: ${option.text}`}
                    onClick={() => handleAnswerSelect(option.id)}
                    disabled={!!isAnswered}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      isSelected
                        ? "bg-[#ECFEFF] border-[#06B6D4]"
                        : "bg-white border-[#E5E7EB] hover:border-[#BAE6FD] hover:bg-[#F9FAFB]"
                    } ${isAnswered ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-semibold ${
                          isSelected
                            ? "bg-[#06B6D4] text-white"
                            : "bg-[#F3F4F6] text-[#6B7280]"
                        }`}
                      >
                        {option.id}
                      </div>
                      <span
                        className={`flex-1 ${
                          isSelected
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

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pb-6">
            <button
              title="Previous Question"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white border-2 border-[#E5E7EB] text-[#1F2937] font-medium hover:border-[#06B6D4] hover:text-[#06B6D4] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[#E5E7EB] disabled:hover:text-[#1F2937] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <div className="text-sm text-[#6B7280] font-medium">
              {currentQuestion + 1} / {totalQuestions}
            </div>

            {currentQuestion === totalQuestions - 1 ? (
              <button
                title="Submit Test"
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
                    Submit Test
                    <CheckCircle2 className="w-5 h-5" />
                  </>
                )}
              </button>
            ) : (
              <button
                title="Next Question"
                onClick={handleNext}
                disabled={!answeredQuestions[currentQuestion]}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#0891B2] text-white font-medium hover:from-[#0891B2] hover:to-[#0E7490] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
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