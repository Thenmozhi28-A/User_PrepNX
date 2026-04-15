import { Clock, FileText, Award, Play, TrendingUp, Loader2, Pause } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export default function MockTest() {
  const navigate = useNavigate();
  const [loadingTestId, setLoadingTestId] = useState<number | null>(null);
  const [pausedTests, setPausedTests] = useState<number[]>([]);

  // Check for paused tests on mount
  useEffect(() => {
    const paused: number[] = [];
    [1, 2, 3].forEach((id) => {
      if (localStorage.getItem(`mockTest_${id}_paused`) === 'true') {
        paused.push(id);
      }
    });
    setPausedTests(paused);
  }, []);

  const mockTests = [
    {
      id: 1,
      title: "Mock Test 1",
      status: "Fresh",
      duration: "120 minutes",
      questions: 100,
      difficulty: "Moderate",
    },
    {
      id: 2,
      title: "Mock Test 2",
      status: "Fresh",
      duration: "120 minutes",
      questions: 100,
      difficulty: "Hard",
    },
    {
      id: 3,
      title: "Mock Test 3",
      status: "Fresh",
      duration: "90 minutes",
      questions: 75,
      difficulty: "Easy",
    },
  ];

  const getStatusBadge = (status: string) => {
    return (
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#D1FAE5] text-[#059669] text-xs font-semibold">
        <div className="w-1.5 h-1.5 bg-[#059669] rounded-full animate-pulse"></div>
        {status}
      </div>
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    if (difficulty === "Easy") return "text-[#10B981] bg-[#D1FAE5]";
    if (difficulty === "Moderate") return "text-[#F59E0B] bg-[#FEF3C7]";
    return "text-[#EF4444] bg-[#FEE2E2]";
  };

  const handleStartTest = (testId: number) => {
    setLoadingTestId(testId);
    // Clear paused state if resuming
    if (pausedTests.includes(testId)) {
      localStorage.removeItem(`mockTest_${testId}_paused`);
    }
    // Show loading for 2 seconds before navigating
    setTimeout(() => {
      navigate(`/mock-test/${testId}`);
    }, 2000);
  };

  return (
    <div className="h-full rounded-3xl bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-hidden">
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

      {/* Scrollable Content */}
      <div className="h-full overflow-y-auto px-6 py-8 hide-scrollbar">
        {/* Centered Content */}
        <div className="max-w-7xl mx-auto">
          {/* Main Card */}
          <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-[#E5E7EB]">
              {/* Left: Title and Subtext */}
              <div>
                <h1 className="text-2xl font-bold text-[#1F2937] mb-1">
                  Mock Tests
                </h1>
                <p className="text-sm text-[#6B7280]">
                  Test your preparation with full-length mock tests designed for UPSC Civil Services
                </p>
              </div>

              {/* Right: View Attempts Button */}
              <button 
                title="View past test attempts"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white text-sm font-semibold hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <TrendingUp className="w-4 h-4" />
                View Attempts
              </button>
            </div>

            {/* Mock Test Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockTests.map((test) => (
                <div
                  key={test.id}
                  className="border border-[#E5E7EB] rounded-xl p-6 hover:bg-[#F9FAFB] transition-all group"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[#1F2937] mb-2">
                        {test.title}
                      </h3>
                      {getStatusBadge(test.status)}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#DBEAFE] flex items-center justify-center group-hover:from-[#2463EB] group-hover:to-[#1E40AF] transition-all">
                      <Award className="w-6 h-6 text-[#2463EB] group-hover:text-white transition-all" />
                    </div>
                  </div>

                  {/* Test Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#F3F4F6] group-hover:bg-[#EEF2FF] transition-all">
                        <Clock className="w-4 h-4 text-[#6B7280]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#9CA3AF] mb-0.5">Duration</p>
                        <p className="text-sm font-semibold text-[#1F2937]">
                          {test.duration}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#F3F4F6] group-hover:bg-[#EEF2FF] transition-all">
                        <FileText className="w-4 h-4 text-[#6B7280]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#9CA3AF] mb-0.5">Questions</p>
                        <p className="text-sm font-semibold text-[#1F2937]">
                          {test.questions} Questions
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#F3F4F6] group-hover:bg-[#EEF2FF] transition-all">
                        <TrendingUp className="w-4 h-4 text-[#6B7280]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#9CA3AF] mb-0.5">Difficulty</p>
                        <div>
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold ${getDifficultyColor(
                              test.difficulty
                            )}`}
                          >
                            {test.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Start/Resume Test Button */}
                  <button
                    title={pausedTests.includes(test.id) ? "Resume Mock Test" : "Start Mock Test"}
                    onClick={() => handleStartTest(test.id)}
                    disabled={loadingTestId === test.id}
                    className={`w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-70 disabled:cursor-not-allowed ${
                      pausedTests.includes(test.id)
                        ? "bg-gradient-to-r from-[#FDE047] to-[#FACC15] text-[#78350F] hover:from-[#FACC15] hover:to-[#EAB308]"
                        : "bg-[#DBEAFE] text-[#2463EB] hover:bg-gradient-to-r hover:from-[#2463EB] hover:to-[#1E40AF] hover:text-white"
                    }`}
                  >
                    {loadingTestId === test.id ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Loading...
                      </>
                    ) : pausedTests.includes(test.id) ? (
                      <>
                        <Pause className="w-4 h-4" />
                        Resume Test
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Start Test
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}