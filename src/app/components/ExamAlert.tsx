import { useState, useEffect } from "react";
import {
  Sparkles,
  Briefcase,
  Building2,
  GraduationCap,
  Bookmark,
  UserCircle,
  TrendingUp,
  Target,
} from "lucide-react";
import CompleteProfile from "./CompleteProfile";
import JobRecommendations from "./JobRecommendations";
import GovernmentJobs from "./GovernmentJobs";
import CorporateJobs from "./CorporateJobs";
import HigherStudies from "./HigherStudies";
import Bookmarked from "./Bookmarked";
import { useGetScrapedTodayCountQuery } from "../../api/examAlertApi";

export default function ExamAlert() {
  const [activeTab, setActiveTab] = useState("for-you");
  const [showCompleteProfile, setShowCompleteProfile] = useState(false);
  const [isProfileCompleted, setIsProfileCompleted] = useState(false);

  // Fetch quick stats
  const { data: statsData } = useGetScrapedTodayCountQuery();
  const newTodayCount = statsData?.count ?? "--";

  // Check if profile is completed on mount
  useEffect(() => {
    const profileCompleted = localStorage.getItem("profileCompleted") === "true";
    setIsProfileCompleted(profileCompleted);
  }, []);

  // Handle profile completion
  const handleProfileComplete = (data: any) => {
    console.log("Profile completed with data:", data);
    localStorage.setItem("profileCompleted", "true");
    setIsProfileCompleted(true);
    setShowCompleteProfile(false);
  };



  const tabs = [
    {
      id: "for-you",
      label: "For You",
      icon: Sparkles,
      description: "Personalized recommendations",
      color: "from-[#8B5CF6] to-[#7C3AED]",
    },
    {
      id: "government",
      label: "Government Jobs",
      icon: Briefcase,
      description: "Public sector opportunities",
      color: "from-[#2463EB] to-[#1E40AF]",
    },
    {
      id: "corporate",
      label: "Corporate Jobs",
      icon: Building2,
      description: "Private sector openings",
      color: "from-[#059669] to-[#047857]",
    },
    {
      id: "higher-studies",
      label: "Higher Studies",
      icon: GraduationCap,
      description: "Academic programs",
      color: "from-[#3B82F6] to-[#2563EB]",
    },
    {
      id: "bookmarked",
      label: "Bookmarked",
      icon: Bookmark,
      description: "Saved opportunities",
      color: "from-[#F59E0B] to-[#D97706]",
    },
  ];

  return (
    <div className="h-full bg-white overflow-hidden flex flex-col p-6">
      {/* Content Layout - 3/9 Grid with no gap */}
      <div className="grid grid-cols-12 flex-1 overflow-hidden">
        {/* Left Section - Tabs (3 columns) */}
        <div className="col-span-3  bg-[#FAFBFC] p-6 overflow-y-auto scrollbar-hide">
          {/* Title Section at Top */}
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-[#1F2937] mb-1">
              Exam Alert
            </h1>
            <p className="text-[#6B7280] text-xs leading-relaxed">
              Discover opportunities tailored to your profile and career goals
            </p>
          </div>

          <div className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  title={`View ${tab.label} notifications`}
                  className={`w-full group relative overflow-hidden flex items-center gap-3.5 p-4 rounded-xl transition-all duration-300 text-left border ${
                    isActive
                      ? "bg-white border-[#E5E7EB]"
                      : "hover:bg-white/60 border-transparent"
                  }`}
                >
                  {/* Active indicator bar */}
                  {isActive && (
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${tab.color}`}
                    ></div>
                  )}

                  {/* Icon container */}
                  <div
                    className={`relative flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 border ${
                      isActive
                        ? `bg-gradient-to-br ${tab.color} border-transparent`
                        : "bg-white border-[#E5E7EB] group-hover:border-[#D1D5DB]"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 transition-all duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-[#6B7280] group-hover:text-[#1F2937]"
                      }`}
                    />
                  </div>

                  {/* Text content */}
                  <div className="flex-1 min-w-0">
                    <div
                      className={`font-semibold text-sm mb-0.5 transition-colors duration-300 ${
                        isActive
                          ? "text-[#1F2937]"
                          : "text-[#4B5563] group-hover:text-[#1F2937]"
                      }`}
                    >
                      {tab.label}
                    </div>
                    <div className="text-xs text-[#9CA3AF] leading-tight">
                      {tab.description}
                    </div>
                  </div>

                  {/* Arrow indicator for active */}
                  {isActive && (
                    <div
                      className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${tab.color}`}
                    ></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Stats Card */}
          <div className="mt-6 p-4 rounded-xl bg-white border border-[#E5E7EB]">
            <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-5">
              Quick Stats
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#DBEAFE] to-[#BFDBFE] flex items-center justify-center">
                    <TrendingUp className="w-3 h-3 text-[#2463EB]" />
                  </div>
                  <span className="text-xs text-[#6B7280]">
                    New Today
                  </span>
                </div>
                <span className="text-sm font-semibold text-[#1F2937]">
                  {newTodayCount}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Content (9 columns) */}
        <div className="col-span-9 bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] overflow-y-auto scrollbar-hide">
          {activeTab === "for-you" && (
            <JobRecommendations />
          )}

          {/* Government Jobs Tab */}
          {activeTab === "government" && (
            <GovernmentJobs />
          )}

          {/* Corporate Jobs Tab */}
          {activeTab === "corporate" && (
            <CorporateJobs />
          )}

          {/* Higher Studies Tab */}
          {activeTab === "higher-studies" && (
            <HigherStudies />
          )}

          {/* Bookmarked Tab */}
          {activeTab === "bookmarked" && (
            <Bookmarked />
          )}

          {/* Placeholder for other tabs */}
          {activeTab !== "for-you" && activeTab !== "government" && activeTab !== "corporate" && activeTab !== "higher-studies" && activeTab !== "bookmarked" && (
            <div className="h-full flex items-center justify-center p-12">
              <div className="text-center max-w-md">
                <div className="mb-6 flex justify-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB] flex items-center justify-center border border-[#E5E7EB]">
                    {(() => {
                      const ActiveIcon =
                        tabs.find((t) => t.id === activeTab)
                          ?.icon || Briefcase;
                      return (
                        <ActiveIcon className="w-12 h-12 text-[#6B7280]" />
                      );
                    })()}
                  </div>
                </div>
                <h2 className="text-2xl font-semibold text-[#1F2937] mb-3">
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h2>
                <p className="text-[#6B7280] text-base">
                  Content for this section coming soon...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {showCompleteProfile && (
        <CompleteProfile
          onClose={() => setShowCompleteProfile(false)}
          onComplete={handleProfileComplete}
        />
      )}
    </div>
  );
}