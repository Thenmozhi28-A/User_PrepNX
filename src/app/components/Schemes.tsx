import {
  Search,
  ChevronDown,
  Briefcase,
  GraduationCap,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Clock,
  Building2,
  Sparkles,
  Filter,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";

export default function Schemes() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // User requirements extracted from search
  const [userRequirements] = useState({
    age: "25 years",
    gender: "Female",
    category: "SC",
    income: "₹2.0 L",
  });

  const languages = [
    "English",
    "Hindi",
    "Tamil",
    "Telugu",
    "Kannada",
    "Malayalam",
  ];

  // Mock scheme results
  const schemeResults = [
    {
      id: 1,
      title: "PM Scholarship Scheme for Engineering Students",
      category: "Education",
      eligibility: "OBC Category, Annual Income < 8 Lakhs",
      benefits: [
        "₹50,000/year for 4 years",
        "Interest-free education loan",
        "Up to ₹10 Lakhs coverage",
      ],
      deadline: "June 30, 2026",
      department: "Ministry of Education",
      applyUrl: "https://scholarships.gov.in/pm-engineering-scheme",
    },
    {
      id: 2,
      title: "National Education Loan Scheme for SC/ST/OBC",
      category: "Education",
      eligibility: "Reserved Categories, Pursuing Technical Education",
      benefits: [
        "Interest subsidy on loans",
        "Credit guarantee coverage",
        "Flexible repayment",
      ],
      deadline: "Rolling basis",
      department: "Ministry of Social Justice",
      applyUrl: "https://socialjustice.gov.in/education-loan",
    },
    {
      id: 3,
      title: "Vidya Lakshmi Portal - Integrated Education Loan",
      category: "Education",
      eligibility: "All students pursuing higher education in India",
      benefits: [
        "Single window application",
        "Compare 40+ bank schemes",
        "Digital processing",
      ],
      deadline: "Open throughout the year",
      department: "Department of Financial Services",
      applyUrl: "https://www.vidyalakshmi.co.in",
    },
    {
      id: 4,
      title: "Post-Matric Scholarship for OBC Students",
      category: "Education",
      eligibility: "OBC students in Class 11 to PhD, Annual Income < 3 Lakhs",
      benefits: [
        "Maintenance allowance",
        "Course fee reimbursement",
        "Study material support",
      ],
      deadline: "November 15, 2026",
      department: "Ministry of Social Justice & Empowerment",
      applyUrl: "https://scholarships.gov.in/post-matric-obc",
    },
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        setShowResults(true);
      }, 1500);
    }
  };

  const handleBackToSearch = () => {
    setShowResults(false);
    setSearchQuery("");
  };

  return (
    <div className="h-full flex flex-col">
      {!showResults ? (
        // Search Interface
        <div className="p-6 h-full">
          <div className="w-full h-full bg-gradient-to-br from-white via-[#F9FAFB] to-[#EEF2FF] rounded-2xl">
            <div className="flex items-center justify-center h-full p-12">
              <div className="w-full max-w-3xl">
                {/* Briefcase Icon */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    {/* Animated glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                    <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
                      <Briefcase className="w-12 h-12 text-white" />
                    </div>
                  </div>
                </div>

                {/* Title and Subtext */}
                <div className="text-center mb-10">
                  <h1 className="text-4xl font-semibold text-[#1F2937] mb-3">
                    Government Schemes Finder
                  </h1>
                  <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
                    Discover relevant government schemes, scholarships, and
                    benefits based on your profile. Get instant access to
                    application details.
                  </p>
                </div>

                {/* Search Input and Language Selector */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                      }}
                      placeholder="Describe your requirements... (e.g., Student, OBC category, need education loan)"
                      title="Scheme Search Input"
                      className="w-full pl-14 pr-5 py-4 rounded-2xl bg-white border border-[#E5E7EB] text-base text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                    />
                  </div>

                  {/* Language Selector */}
                  <div className="relative">
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      title="Select Language"
                      className="appearance-none pl-5 pr-12 py-4 rounded-2xl bg-white border border-[#E5E7EB] text-base text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all cursor-pointer font-medium min-w-[160px]"
                    >
                      {languages.map((lang) => (
                        <option key={lang} value={lang}>
                          {lang}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280] pointer-events-none" />
                  </div>
                </div>

                {/* Search Button */}
                <button
                  onClick={handleSearch}
                  disabled={isLoading || !searchQuery.trim()}
                  title="Search for Government Schemes"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white font-semibold text-lg hover:from-[#1D4ED8] hover:to-[#1E3A8A] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Searching...
                    </span>
                  ) : (
                    "Find Schemes"
                  )}
                </button>

                {/* Quick Suggestions */}
                <div className="mt-8">
                  <p className="text-sm text-[#6B7280] mb-3 text-center">
                    Try these examples:
                  </p>
                  <div className="flex flex-row gap-2 justify-center">
                    {[
                      "I'm a 25-year-old woman, SC category, annual income 2 lakhs, want to start a business",
                      "I'm a farmer with 5 acres, need help with irrigation and crop insurance",
                    ].map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => setSearchQuery(suggestion)}
                        title={`Use suggestion: ${suggestion}`}
                        className="px-4 py-2 rounded-full bg-white border border-[#E5E7EB] text-sm text-[#6B7280] hover:border-[#2463EB] hover:text-[#2463EB] hover:bg-[#EEF2FF] transition-all"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Search Results
        <div className="h-full flex flex-col overflow-hidden bg-gradient-to-br from-white via-[#F9FAFB] to-[#F0F9FA]">
          <div className="h-full overflow-y-auto scrollbar-hide p-6">
            {/* Header Card with User Profile */}
            <div className="mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
                {/* Top Row: Title and Actions */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles className="w-6 h-6 text-[#2463EB]" />
                      <h2 className="text-2xl font-semibold text-[#1F2937]">
                        Found 10 Relevant Schemes
                      </h2>
                    </div>
                    <p className="text-sm text-[#6B7280]">
                      Processed in 2.1s • Relevance scored and ranked
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 ml-6">
                    <button
                      onClick={handleBackToSearch}
                      title="Back to Search Results"
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-sm font-medium text-[#6B7280] hover:text-[#2463EB] hover:border-[#2463EB] hover:bg-[#EEF2FF] transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Search
                    </button>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#E5E7EB] my-4"></div>

                {/* User Profile Tags */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">
                    Your Profile:
                  </span>
                  <div className="px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/20 text-xs font-medium text-[#1F2937]">
                    Age: <span className="text-[#2463EB]">{userRequirements.age}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/20 text-xs font-medium text-[#1F2937]">
                    Gender: <span className="text-[#2463EB]">{userRequirements.gender}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/20 text-xs font-medium text-[#1F2937]">
                    Category: <span className="text-[#2463EB]">{userRequirements.category}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/20 text-xs font-medium text-[#1F2937]">
                    Income: <span className="text-[#2463EB]">{userRequirements.income}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Layout: Sidebar (3) + Results (9) */}
            <div className="grid grid-cols-12 gap-6">
              {/* Left Sidebar - Filters (3 columns) */}
              <div className="col-span-3">
                {/* Combined Filter Card */}
                <div className="bg-white rounded-2xl border border-[#E5E7EB] p-6">
                  {/* Search Filter */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-[#1F2937] mb-3 flex items-center gap-2">
                      <Search className="w-4 h-4 text-[#2463EB]" />
                      Search
                    </h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                      <input
                        type="text"
                        placeholder="Filter schemes..."
                        title="Filter results by keyword"
                        className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#E5E7EB] my-6"></div>

                  {/* Category Filter */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-[#1F2937] mb-3 flex items-center gap-2">
                      <Filter className="w-4 h-4 text-[#2463EB]" />
                      Category
                    </h3>
                    <div className="space-y-2">
                      {[
                        { name: "Education", count: 4 },
                        { name: "Healthcare", count: 2 },
                        { name: "Employment", count: 3 },
                        { name: "Business", count: 1 },
                      ].map((category) => (
                        <label
                          key={category.name}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-[#F9FAFB] cursor-pointer transition-all group"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              defaultChecked={category.name === "Education"}
                              title={`Filter by ${category.name}`}
                              className="w-4 h-4 rounded border-[#D1D5DB] text-[#2463EB] focus:ring-[#2463EB] focus:ring-offset-0"
                            />
                            <span className="text-sm text-[#1F2937] group-hover:text-[#2463EB] transition-colors">
                              {category.name}
                            </span>
                          </div>
                          <span className="text-xs font-medium text-[#6B7280] bg-[#F3F4F6] px-2 py-0.5 rounded-md">
                            {category.count}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#E5E7EB] my-6"></div>

                  {/* Sort By */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-[#1F2937] mb-3 flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-[#2463EB]" />
                      Sort By
                    </h3>
                    <div className="relative">
                      <select 
                        title="Sort Results"
                        className="w-full appearance-none px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#1F2937] focus:outline-none focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all cursor-pointer"
                      >
                        <option>Most Relevant</option>
                        <option>Deadline (Earliest)</option>
                        <option>Recently Added</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280] pointer-events-none" />
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-[#E5E7EB] my-6"></div>

                  {/* Quick Stats */}
                  <div className="p-4 rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-4 h-4 text-[#2463EB]" />
                      <h3 className="text-sm font-semibold text-[#1F2937]">
                        Quick Stats
                      </h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-[#6B7280]">Total Schemes</span>
                        <span className="text-sm font-semibold text-[#2463EB]">10</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-[#6B7280]">Matched</span>
                        <span className="text-sm font-semibold text-[#16A34A]">8</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-[#6B7280]">Expiring Soon</span>
                        <span className="text-sm font-semibold text-[#DC2626]">2</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Content - Scheme Cards (9 columns) */}
              <div className="col-span-9 space-y-5">
                {schemeResults.map((scheme) => (
                  <div
                    key={scheme.id}
                    className="bg-white rounded-2xl border border-[#E5E7EB] p-6 hover:border-[#2463EB] hover:shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
                  >
                    {/* Card Header with Apply Button */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-12 h-12 rounded-xl bg-[#EEF2FF] flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="w-6 h-6 text-[#2463EB]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-[#1F2937] leading-tight">
                            {scheme.title}
                          </h3>
                          <p className="text-xs text-[#6B7280] mt-0.5 flex items-center gap-1">
                            <Building2 className="w-3 h-3" />
                            {scheme.department}
                          </p>
                        </div>
                      </div>
                      {/* Apply Button - Top Right */}
                      <a
                        href={scheme.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2 bg-[#EEF2FF] text-[#2463EB] rounded-lg text-sm font-medium hover:bg-[#2463EB] hover:text-white transition-all duration-300 flex-shrink-0 ml-4"
                      >
                        Apply Now
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {/* Match Reason */}
                    <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-[#F0FDF4] to-[#DCFCE7] border border-[#86EFAC]/30">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-[#15803D] leading-relaxed">
                          <span className="font-semibold">Perfect match:</span>{" "}
                          {scheme.eligibility}
                        </p>
                      </div>
                    </div>

                    {/* Scheme Details */}
                    <div className="space-y-5">
                      {/* Eligibility */}
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2463EB]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#6B7280] mb-1">
                            ELIGIBILITY CRITERIA
                          </p>
                          <p className="text-sm text-[#1F2937] leading-relaxed">
                            {scheme.eligibility}
                          </p>
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#2463EB]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#6B7280] mb-2">
                            KEY BENEFITS
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {scheme.benefits.map((benefit, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#2463EB]/20 text-xs font-medium text-[#1F2937]"
                              >
                                {benefit}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Deadline */}
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Clock className="w-3.5 h-3.5 text-[#2463EB]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#6B7280] mb-1">
                            APPLICATION DEADLINE
                          </p>
                          <p className="text-sm font-medium text-[#1F2937]">
                            {scheme.deadline}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}