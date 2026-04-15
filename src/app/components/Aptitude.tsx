import { useState, useEffect } from "react";
import { Brain, ArrowRight, Loader2, ChevronDown, ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2, XCircle, AlertCircle, BarChart3, Trophy, RotateCcw, Eye, TrendingUp, Zap, Timer, Clock } from "lucide-react";

export default function Aptitude() {
  const [currentView, setCurrentView] = useState<"search" | "configure" | "mode-selection" | "questions" | "results">("search");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMode, setSelectedMode] = useState<"practice" | "test" | "">("");
  const [startButtonLoading, setStartButtonLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<number, { answer: string; isCorrect: boolean }>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);
  
  // Timer state for Test Mode
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  // Category options
  const categories = [
    {
      id: "logical-reasoning",
      name: "Logical Reasoning",
    },
    {
      id: "quantitative-aptitude",
      name: "Quantitative Aptitude",
    },
    {
      id: "verbal-ability",
      name: "Verbal Ability",
    },
    {
      id: "data-interpretation",
      name: "Data Interpretation",
    },
  ];

  // Topics based on category
  const topicsByCategory: Record<string, string[]> = {
    "logical-reasoning": [
      "Analogies",
      "Blood Relations",
      "Coding-Decoding",
      "Direction Sense",
      "Syllogisms",
      "Puzzles",
      "Series",
      "Statement & Assumptions"
    ],
    "quantitative-aptitude": [
      "Number System",
      "Percentage",
      "Profit & Loss",
      "Simple & Compound Interest",
      "Time & Work",
      "Time & Distance",
      "Average",
      "Ratio & Proportion"
    ],
    "verbal-ability": [
      "Reading Comprehension",
      "Sentence Correction",
      "Para Jumbles",
      "Fill in the Blanks",
      "Synonyms & Antonyms",
      "Idioms & Phrases",
      "Spotting Errors",
      "Sentence Improvement"
    ],
    "data-interpretation": [
      "Tables",
      "Bar Graphs",
      "Line Graphs",
      "Pie Charts",
      "Mixed Graphs",
      "Data Sufficiency",
      "Caselets",
      "Data Analysis"
    ]
  };

  const difficultyLevels = [
    { id: "all", name: "All Types" },
    { id: "easy", name: "Easy" },
    { id: "medium", name: "Medium" },
    { id: "hard", name: "Hard" }
  ];

  // Mock Aptitude Questions
  const mockQuestions = [
    {
      id: 1,
      question: "If A is coded as 1, B as 3, C as 5, and so on, what is the code for 'M'?",
      tags: ["Logical Reasoning", "Easy", "Coding-Decoding"],
      options: [
        { id: "A", text: "23" },
        { id: "B", text: "25" },
        { id: "C", text: "27" },
        { id: "D", text: "29" },
      ],
      correctAnswer: "B",
      explanation: "Following the pattern A=1, B=3, C=5... Each letter is coded as (position × 2) - 1. For M (13th letter): (13 × 2) - 1 = 25.",
    },
    {
      id: 2,
      question: "In a class of 60 students, 40% are girls. How many boys are there in the class?",
      tags: ["Quantitative Aptitude", "Easy", "Percentage"],
      options: [
        { id: "A", text: "24" },
        { id: "B", text: "30" },
        { id: "C", text: "36" },
        { id: "D", text: "42" },
      ],
      correctAnswer: "C",
      explanation: "40% are girls means 60% are boys. Number of boys = 60% of 60 = (60/100) × 60 = 36.",
    },
    {
      id: 3,
      question: "Choose the word that is most similar in meaning to 'ARDUOUS':",
      tags: ["Verbal Ability", "Medium", "Synonyms"],
      options: [
        { id: "A", text: "Simple" },
        { id: "B", text: "Difficult" },
        { id: "C", text: "Pleasant" },
        { id: "D", text: "Quick" },
      ],
      correctAnswer: "B",
      explanation: "ARDUOUS means involving or requiring strenuous effort; difficult and tiring. Therefore, 'Difficult' is the closest synonym.",
    },
    {
      id: 4,
      question: "A man walks 5 km towards South and then turns to the right. After walking 3 km, he turns to the left and walks 5 km. In which direction is he from the starting point?",
      tags: ["Logical Reasoning", "Medium", "Direction Sense"],
      options: [
        { id: "A", text: "South-West" },
        { id: "B", text: "South-East" },
        { id: "C", text: "North-West" },
        { id: "D", text: "North-East" },
      ],
      correctAnswer: "A",
      explanation: "Starting point → 5 km South → 3 km West (right from South) → 5 km South (left from West) = Total 10 km South and 3 km West = South-West direction.",
    },
    {
      id: 5,
      question: "If the ratio of the ages of A and B is 3:5 and B is 10 years older than A, what is A's age?",
      tags: ["Quantitative Aptitude", "Medium", "Ratio & Proportion"],
      options: [
        { id: "A", text: "15 years" },
        { id: "B", text: "18 years" },
        { id: "C", text: "20 years" },
        { id: "D", text: "25 years" },
      ],
      correctAnswer: "A",
      explanation: "Let A's age = 3x and B's age = 5x. Given: 5x - 3x = 10, so 2x = 10, x = 5. Therefore, A's age = 3x = 15 years.",
    },
    {
      id: 6,
      question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
      tags: ["Logical Reasoning", "Medium", "Series"],
      options: [
        { id: "A", text: "40" },
        { id: "B", text: "42" },
        { id: "C", text: "44" },
        { id: "D", text: "48" },
      ],
      correctAnswer: "B",
      explanation: "The pattern is n × (n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42.",
    },
    {
      id: 7,
      question: "A shopkeeper sells an article at 20% profit. If he had bought it at 10% less and sold it for ₹22 more, he would have gained 40%. Find the cost price.",
      tags: ["Quantitative Aptitude", "Hard", "Profit & Loss"],
      options: [
        { id: "A", text: "₹100" },
        { id: "B", text: "₹110" },
        { id: "C", text: "₹120" },
        { id: "D", text: "₹150" },
      ],
      correctAnswer: "B",
      explanation: "Let CP = x. First SP = 1.2x. New CP = 0.9x, New SP = 1.2x + 22. New profit: 1.2x + 22 = 1.4(0.9x). Solving: 1.2x + 22 = 1.26x, 22 = 0.06x, x = 110.",
    },
    {
      id: 8,
      question: "Rearrange the jumbled sentence: P: and the economy Q: the impact of technology R: is being felt S: on society",
      tags: ["Verbal Ability", "Medium", "Para Jumbles"],
      options: [
        { id: "A", text: "QRSP" },
        { id: "B", text: "QSRP" },
        { id: "C", text: "RQSP" },
        { id: "D", text: "SQRP" },
      ],
      correctAnswer: "A",
      explanation: "The correct sequence is 'The impact of technology (Q) is being felt (R) on society (S) and the economy (P)' = QRSP.",
    },
    {
      id: 9,
      question: "If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are definitely Lazzies.",
      tags: ["Logical Reasoning", "Easy", "Syllogisms"],
      options: [
        { id: "A", text: "True" },
        { id: "B", text: "False" },
        { id: "C", text: "Uncertain" },
        { id: "D", text: "None of the above" },
      ],
      correctAnswer: "A",
      explanation: "This follows the transitive property of syllogism. If A⊂B and B⊂C, then A⊂C. Therefore, all Bloops are definitely Lazzies.",
    },
    {
      id: 10,
      question: "A train 150m long passes a pole in 15 seconds. What is the speed of the train in km/hr?",
      tags: ["Quantitative Aptitude", "Medium", "Time & Distance"],
      options: [
        { id: "A", text: "30 km/hr" },
        { id: "B", text: "36 km/hr" },
        { id: "C", text: "40 km/hr" },
        { id: "D", text: "45 km/hr" },
      ],
      correctAnswer: "B",
      explanation: "Speed = Distance/Time = 150m/15s = 10 m/s. Converting to km/hr: 10 × (18/5) = 36 km/hr.",
    },
    {
      id: 11,
      question: "The antonym of 'BENEVOLENT' is:",
      tags: ["Verbal Ability", "Easy", "Antonyms"],
      options: [
        { id: "A", text: "Kind" },
        { id: "B", text: "Malevolent" },
        { id: "C", text: "Generous" },
        { id: "D", text: "Friendly" },
      ],
      correctAnswer: "B",
      explanation: "BENEVOLENT means kind and well-meaning. The antonym is MALEVOLENT, which means having or showing a wish to do evil to others.",
    },
    {
      id: 12,
      question: "In a certain code, DELHI is written as CCIDD. How will BOMBAY be written in that code?",
      tags: ["Logical Reasoning", "Medium", "Coding-Decoding"],
      options: [
        { id: "A", text: "ALDXV" },
        { id: "B", text: "ANLZX" },
        { id: "C", text: "AKLYV" },
        { id: "D", text: "ANLYX" },
      ],
      correctAnswer: "D",
      explanation: "Each letter is moved backward by its position number: D(-1)=C, E(-2)=C, L(-3)=I, H(-4)=D, I(-5)=D. Similarly: B(-1)=A, O(-2)=M→N, M(-3)=J→L, B(-4)=X→Y, A(-5)=V→X, Y(-6)=S→X.",
    },
    {
      id: 13,
      question: "The average of 5 consecutive numbers is 30. What is the largest number?",
      tags: ["Quantitative Aptitude", "Easy", "Average"],
      options: [
        { id: "A", text: "30" },
        { id: "B", text: "32" },
        { id: "C", text: "34" },
        { id: "D", text: "35" },
      ],
      correctAnswer: "B",
      explanation: "For consecutive numbers, the average equals the middle number. So the numbers are 28, 29, 30, 31, 32. The largest is 32.",
    },
    {
      id: 14,
      question: "A, B, and C can complete a work in 10, 12, and 15 days respectively. Working together, how many days will they take to complete the work?",
      tags: ["Quantitative Aptitude", "Hard", "Time & Work"],
      options: [
        { id: "A", text: "4 days" },
        { id: "B", text: "5 days" },
        { id: "C", text: "6 days" },
        { id: "D", text: "8 days" },
      ],
      correctAnswer: "A",
      explanation: "A's work in 1 day = 1/10, B's = 1/12, C's = 1/15. Combined = 1/10 + 1/12 + 1/15 = (6+5+4)/60 = 15/60 = 1/4. So they take 4 days together.",
    },
    {
      id: 15,
      question: "Find the error in the sentence: 'Each of the students have submitted their assignments on time.'",
      tags: ["Verbal Ability", "Medium", "Spotting Errors"],
      options: [
        { id: "A", text: "Each of the students" },
        { id: "B", text: "have submitted" },
        { id: "C", text: "their assignments" },
        { id: "D", text: "on time" },
      ],
      correctAnswer: "B",
      explanation: "'Each' is singular, so it should be 'has submitted' instead of 'have submitted'. The correct sentence is: 'Each of the students has submitted their assignments on time.'",
    },
  ];

  const handleContinue = () => {
    if (selectedCategory) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setCurrentView("configure");
      }, 1000);
    }
  };

  const handleBackToSearch = () => {
    setCurrentView("search");
    setSelectedTopic("");
    setSelectedDifficulty("");
  };

  const handleStartPractice = () => {
    if (selectedTopic && selectedDifficulty) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setCurrentView("mode-selection");
      }, 1500);
    }
  };

  const getCategoryName = () => {
    return categories.find(c => c.id === selectedCategory)?.name || "";
  };

  // Timer useEffect for Test Mode
  useEffect(() => {
    if (currentView === "questions" && selectedMode === "test" && !isReviewMode) {
      // Start timer
      const interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
      setTimerInterval(interval);

      // Cleanup on unmount or view change
      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    } else {
      // Clear timer if not in test mode questions
      if (timerInterval) {
        clearInterval(timerInterval);
        setTimerInterval(null);
      }
    }
  }, [currentView, selectedMode, isReviewMode]);

  // Format time for display (MM:SS)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Question page handlers
  const totalQuestions = mockQuestions.length;
  const attemptedCount = Object.keys(answeredQuestions).length;
  const pendingCount = totalQuestions - attemptedCount;
  const correctCount = Object.values(answeredQuestions).filter((a) => a.isCorrect).length;
  const wrongCount = attemptedCount - correctCount;
  const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
  const score = correctCount * 10;
  const correctPercentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const wrongPercentage = totalQuestions > 0 ? Math.round((wrongCount / totalQuestions) * 100) : 0;
  const progressPercentage = totalQuestions > 0 ? Math.round((attemptedCount / totalQuestions) * 100) : 0;

  const currentQ = mockQuestions[currentQuestion];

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
      setSelectedAnswer(answeredQuestions[currentQuestion + 1]?.answer || null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answeredQuestions[currentQuestion - 1]?.answer || null);
    }
  };

  const handleQuestionJump = (index: number) => {
    setCurrentQuestion(index);
    setSelectedAnswer(answeredQuestions[index]?.answer || null);
  };


  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setCurrentView("results");
      setIsSubmitting(false);
    }, 1500);
  };

  const handleReviewAnswers = () => {
    setCurrentView("questions");
    setCurrentQuestion(0);
    setIsReviewMode(true);
  };

  const handleNewPractice = () => {
    setCurrentView("search");
    setSelectedCategory("");
    setSelectedTopic("");
    setSelectedDifficulty("");
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnsweredQuestions({});
    setIsReviewMode(false);
  };

  const handleBackToConfig = () => {
    setCurrentView("configure");
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnsweredQuestions({});
    setIsReviewMode(false);
  };

  // Results Page
  if (currentView === "results") {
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
                    style={{ width: `${accuracy}%` } as React.CSSProperties}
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
              onClick={handleReviewAnswers}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-[#1F2937] font-semibold hover:border-[#2463EB] hover:text-[#2463EB] hover:bg-white transition-all"
            >
              <Eye className="w-5 h-5" />
              Review Answers
            </button>
            <button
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

  // Questions Page
  if (currentView === "questions") {
    return (
      <div className="h-full rounded-3xl bg-[#F9FAFB] overflow-hidden flex flex-col">
        {/* Top Progress Bar */}
        <div className="bg-white border-b border-[#E5E7EB]">
          <div className="h-2 bg-[#E5E7EB]">
            <div
              className="h-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] transition-all duration-300"
              style={{
                width: `${((currentQuestion + 1) / totalQuestions) * 100}%`,
              } as React.CSSProperties}
            />
          </div>
          {/* Header */}
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={handleBackToConfig}
                title="Return to configuration settings"
                className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] px-4 py-2.5 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4 text-[#6B7280]" />
                  <span className="text-sm font-medium text-[#6B7280]">
                    Back to Filters
                  </span>
                </div>
              </button>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
              <div className="text-sm">
                <span className="font-semibold text-[#1F2937]">
                  Question {currentQuestion + 1}
                </span>
                <span className="text-[#6B7280]"> of {totalQuestions}</span>
              </div>
              
              {/* Timer - Only show in Test Mode */}
              {selectedMode === "test" && !isReviewMode && (
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#EEF2FF] to-[#DBEAFE] border border-[#2463EB]/20">
                  <Clock className="w-4 h-4 text-[#2463EB]" />
                  <span className="text-sm font-semibold text-[#2463EB]">
                    {formatTime(timeElapsed)}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleSubmit}
                title="Submit and end current test"
                className="px-4 py-2 rounded-lg bg-[#FEE2E2] text-[#EF4444] font-medium text-sm hover:bg-[#FECACA] transition-colors"
              >
                End Test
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
                  <span className="text-sm text-[#6B7280]">Pending</span>
                  <span className="text-sm font-semibold text-[#F59E0B]">
                    {pendingCount}
                  </span>
                </div>
                
                {/* Progress Section */}
                <div className="pt-2 border-t border-[#E5E7EB]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B7280]">Progress</span>
                    <span className="text-sm font-semibold text-[#10B981]">
                      {progressPercentage}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` } as React.CSSProperties}
                    />
                  </div>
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

                  return (
                    <button
                      key={index}
                      onClick={() => handleQuestionJump(index)}
                      title={`Jump to Question ${index + 1}`}
                      className={`relative aspect-square rounded-lg font-medium text-sm transition-all ${
                        isCurrent
                          ? "bg-[#2463EB] text-white ring-2 ring-[#2463EB] ring-offset-2"
                          : isReviewMode && isAnswered
                          ? isAnswered.isCorrect
                            ? "bg-[#D1FAE5] text-[#10B981] hover:bg-[#A7F3D0]"
                            : "bg-[#FEE2E2] text-[#EF4444] hover:bg-[#FECACA]"
                          : isAnswered
                          ? "bg-[#DBEAFE] text-[#2463EB] hover:bg-[#BFDBFE]"
                          : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
                      }`}
                    >
                      {index + 1}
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
                {isReviewMode ? (
                  <>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-4 h-4 rounded bg-[#D1FAE5]" />
                      <span className="text-[#6B7280]">Correct</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-4 h-4 rounded bg-[#FEE2E2]" />
                      <span className="text-[#6B7280]">Incorrect</span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-4 h-4 rounded bg-[#DBEAFE]" />
                    <span className="text-[#6B7280]">Answered</span>
                  </div>
                )}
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
                  const showResult = isAnswered && isReviewMode;

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleAnswerSelect(option.id)}
                      disabled={!!isAnswered}
                      title={`Select Option ${option.id}: ${option.text}`}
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

            {/* Explanation Card - Only show in review mode */}
            {answeredQuestions[currentQuestion] && isReviewMode && (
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
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] text-white font-medium hover:from-[#059669] hover:to-[#047857] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Practice
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              ) : (
                <button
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

  // Mode Selection Page
  if (currentView === "mode-selection") {
    return (
      <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden flex flex-col animate-fadeIn">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-4xl">
            {/* Header */}
            <div className="text-center mb-10 animate-slideDown">
              <h1 className="text-3xl font-semibold text-[#1F2937] mb-2">
                Choose Your Mode
              </h1>
              <p className="text-[#6B7280] text-base">
                Select how you want to practice
              </p>
            </div>

            {/* Two Cards */}
            <div className="grid grid-cols-2 gap-6 mb-8 animate-slideUp">
              {/* Practice Mode Card */}
              <button
                onClick={() => setSelectedMode("practice")}
                title="Select Practice Mode"
                className={`relative overflow-hidden rounded-2xl p-6 text-left border-2 transition-all duration-300 ${
                  selectedMode === "practice"
                    ? "bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE] border-[#2463EB] shadow-lg shadow-[#2463EB]/20"
                    : "bg-white border-[#E5E7EB] hover:border-[#BFDBFE] hover:shadow-md"
                }`}
              >
                {/* Selected Checkmark */}
                {selectedMode === "practice" && (
                  <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#2463EB] flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}

                <div className="flex items-center gap-2 mb-4">
                  <Zap className={`w-5 h-5 ${selectedMode === "practice" ? "text-[#2463EB]" : "text-[#EAB308]"}`} />
                  <h3 className={`text-xl font-semibold ${selectedMode === "practice" ? "text-[#1F2937]" : "text-[#374151]"}`}>
                    Practice Mode
                  </h3>
                </div>
                <p className="text-[#6B7280] text-sm mb-6">
                  Perfect for learning and revision
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "practice" ? "text-[#2463EB]" : "text-[#10B981]"}`}>✓</span>
                    <span>View answers immediately</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "practice" ? "text-[#2463EB]" : "text-[#10B981]"}`}>✓</span>
                    <span>See detailed explanations</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "practice" ? "text-[#2463EB]" : "text-[#10B981]"}`}>✓</span>
                    <span>No time pressure</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "practice" ? "text-[#2463EB]" : "text-[#10B981]"}`}>✓</span>
                    <span>Bookmark questions</span>
                  </li>
                </ul>
              </button>

              {/* Test Mode Card */}
              <button
                onClick={() => setSelectedMode("test")}
                title="Select Test Mode"
                className={`relative overflow-hidden rounded-2xl p-6 text-left border-2 transition-all duration-300 ${
                  selectedMode === "test"
                    ? "bg-gradient-to-br from-[#ECFEFF] to-[#CFFAFE] border-[#06B6D4] shadow-lg shadow-[#06B6D4]/20"
                    : "bg-white border-[#E5E7EB] hover:border-[#BAE6FD] hover:shadow-md"
                }`}
              >
                {/* Selected Checkmark */}
                {selectedMode === "test" && (
                  <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-[#06B6D4] flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}

                <div className="flex items-center gap-2 mb-4">
                  <Timer className={`w-5 h-5 ${selectedMode === "test" ? "text-[#06B6D4]" : "text-[#0891B2]"}`} />
                  <h3 className={`text-xl font-semibold ${selectedMode === "test" ? "text-[#1F2937]" : "text-[#374151]"}`}>
                    Test Mode
                  </h3>
                </div>
                <p className="text-[#6B7280] text-sm mb-6">
                  Simulate real exam conditions
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "test" ? "text-[#06B6D4]" : "text-[#10B981]"}`}>✓</span>
                    <span>Timer tracking</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "test" ? "text-[#06B6D4]" : "text-[#10B981]"}`}>✓</span>
                    <span>Flag questions for review</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "test" ? "text-[#06B6D4]" : "text-[#10B981]"}`}>✓</span>
                    <span>Detailed performance stats</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#4B5563]">
                    <span className={`mt-0.5 ${selectedMode === "test" ? "text-[#06B6D4]" : "text-[#10B981]"}`}>✓</span>
                    <span>Answers shown after submit</span>
                  </li>
                </ul>
              </button>
            </div>

            {/* Single Start Button */}
            <div className="animate-slideUp">
              <button
                onClick={() => {
                  if (selectedMode) {
                    setStartButtonLoading(true);
                    setTimeout(() => {
                      setStartButtonLoading(false);
                      setCurrentView("questions");
                    }, 2000);
                  }
                }}
                disabled={!selectedMode || startButtonLoading}
                title="Start selected practice or test mode"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-base hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {startButtonLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    Start
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
              {!selectedMode && (
                <p className="text-center text-xs text-[#9CA3AF] mt-3">
                  Please select a mode to continue
                </p>
              )}
            </div>

            {/* Back Button */}
            <div className="text-center mt-8">
              <button
                onClick={() => {
                  setCurrentView("configure");
                  setSelectedMode("");
                }}
                className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] px-4 py-2.5 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4 text-[#6B7280]" />
                  <span className="text-sm font-medium text-[#6B7280]">Back to Filters</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Configure Page
  if (currentView === "configure") {
    return (
      <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden flex flex-col">
        <div className="flex-1 flex flex-col p-8 overflow-y-auto scrollbar-hide">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-semibold text-[#1F2937]">
                {getCategoryName()}
              </h1>
              <p className="text-sm text-[#6B7280] mt-1">
                Configure your practice session preferences
              </p>
            </div>
            <button
              onClick={handleBackToSearch}
              title="Return to Category Selection"
              className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] px-4 py-2.5 hover:bg-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4 text-[#6B7280]" />
                <span className="text-sm font-medium text-[#6B7280]">
                  Back to Search
                </span>
              </div>
            </button>
          </div>

          {/* Content Container */}
          <div className="max-w-4xl mx-auto w-full space-y-6">
            {/* Sequential Filtering Guide */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#EEF2FF] to-[#DBEAFE] border border-[#BFDBFE]/50">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#DBEAFE] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#2463EB] text-sm font-bold">1</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1F2937]">
                      Select Topic
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      Choose from available topics <span className="text-[#EF4444] font-medium">(Required)</span>
                    </p>
                  </div>
                </div>
                
                <ArrowRight className="w-5 h-5 text-[#2463EB] flex-shrink-0" />
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#DBEAFE] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#2463EB] text-sm font-bold">2</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1F2937]">
                      Select Difficulty
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      Filter by difficulty level <span className="text-[#10B981] font-medium">(Optional)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Select Topic */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <label className="block text-sm font-semibold text-[#1F2937] mb-3">
                Select Topic <span className="text-[#EF4444]">*</span>
              </label>
              <div className="relative">
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  title="Select Practice Topic"
                  className="w-full appearance-none pl-5 pr-12 py-4 rounded-xl bg-white border-2 border-[#E5E7EB] text-base text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all cursor-pointer font-medium"
                >
                  <option value="">Choose a topic</option>
                  {selectedCategory && topicsByCategory[selectedCategory]?.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280] pointer-events-none" />
              </div>
            </div>

            {/* Select Difficulty Level */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
              <label className="block text-sm font-semibold text-[#1F2937] mb-3">
                Select Difficulty Level
              </label>
              <div className="flex flex-wrap gap-3">
                {difficultyLevels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedDifficulty(level.id)}
                    title={`Select ${level.name} difficulty`}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                      selectedDifficulty === level.id
                        ? "bg-[#DBEAFE] text-[#2463EB]"
                        : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#1F2937]"
                    }`}
                  >
                    {level.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Start Practice Button */}
            <div className="pt-4">
              <button
                onClick={handleStartPractice}
                disabled={!selectedTopic || !selectedDifficulty || isLoading}
                title="Generate and start practice session"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-base hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Questions...
                  </>
                ) : (
                  <>
                    Start Practice
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
              {(!selectedTopic || !selectedDifficulty) && (
                <p className="text-center text-xs text-[#9CA3AF] mt-3">
                  Please select both topic and difficulty level to continue
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Search Page (Category Selection)
  return (
    <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl">
          <div className="text-center">
            {/* Icon Box */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                {/* Animated glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                  <Brain className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-semibold text-[#1F2937] mb-3">
              Aptitude Training
            </h1>

            {/* Subtext */}
            <div className="max-w-2xl mx-auto mb-10">
              <p className="text-[#6B7280] text-lg leading-relaxed">
                Select a category to start practicing and enhance your skills for competitive exams. Choose from our comprehensive aptitude training modules.
              </p>
            </div>

            {/* Search and Select Section */}
            <div className="max-w-2xl mx-auto">
              {/* Category Dropdown */}
              <div className="relative mb-6">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  title="Select Aptitude Category"
                  className="w-full appearance-none pl-5 pr-12 py-5 rounded-2xl bg-white border-2 border-[#E5E7EB] text-base text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all cursor-pointer font-medium"
                >
                  <option value="">Select your category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#6B7280] pointer-events-none" />
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                disabled={!selectedCategory || isLoading}
                title="Continue to configuration"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-lg hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Popular Categories */}
              <div className="mt-10">
                <p className="text-sm text-[#6B7280] mb-4 text-center">
                  Popular Categories:
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {categories.slice(0, 3).map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      title={`Select Category: ${category.name}`}
                      className={`px-4 py-2 rounded-full border transition-all ${
                        selectedCategory === category.id
                          ? "bg-[#2463EB] text-white border-[#2463EB]"
                          : "bg-white border-[#E5E7EB] text-[#6B7280] hover:border-[#2463EB] hover:text-[#2463EB] hover:bg-[#EEF2FF]"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}