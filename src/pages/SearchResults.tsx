import { Search, Sparkles } from 'lucide-react';
import imgImageUserProfile from "../assets/0d5da6ab018faf09b0940ac3e0ab4d6d514c431f.png";
import GoogleLogo from "../imports/Container";
import svgPaths from "../imports/svg-p4mfxuaaxh";
import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';

const searchResults = [
  {
    url: "https://prepnx.com",
    title: "PrepNX - AI-Powered UPSC Exam Preparation Platform",
    description: "PrepNX is India's leading UPSC preparation platform offering AI-powered tutoring, smart search, mock tests, and personalized study plans. Join thousands of successful civil service aspirants."
  },
  {
    url: "https://prepnx.com/current-affairs",
    title: "Current Affairs for UPSC - Daily Updates | PrepNX",
    description: "Stay updated with daily current affairs, news analysis, and monthly compilations specifically curated for UPSC CSE preparation. AI-powered insights and quiz-based learning."
  },
  {
    url: "https://prepnx.com/mock-tests",
    title: "UPSC Mock Tests & Previous Year Papers | PrepNX",
    description: "Practice with AI-generated mock tests, previous year question papers, and detailed performance analytics. Get instant feedback and personalized improvement suggestions."
  },
  {
    url: "https://prepnx.com/study-plans",
    title: "Personalized UPSC Study Plans - Smart Learning | PrepNX",
    description: "Create customized study schedules based on your strengths and weaknesses. Our AI tutor adapts to your learning pace and helps optimize your preparation strategy."
  }
];

export default function SearchResults() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Add slight delay before showing results for smooth effect
      setTimeout(() => setShowResults(true), 100);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Browser Chrome - Top Tab Bar */}
      <div className="bg-[#202124] h-[52px] flex items-center px-4 gap-3">
        {/* Window Controls */}
        <div className="flex gap-2">
          <div title="Close" className="w-3 h-3 rounded-full bg-[#ff5f57] cursor-pointer" />
          <div title="Minimize" className="w-3 h-3 rounded-full bg-[#febc2e] cursor-pointer" />
          <div title="Maximize" className="w-3 h-3 rounded-full bg-[#28c840] cursor-pointer" />
        </div>
        
        {/* Active Tab */}
        <div className="bg-[#303134] rounded-t-lg px-4 py-2 flex items-center gap-2 min-w-[200px]">
          <Search className="w-4 h-4 text-[#99a1af]" />
          <span className="text-[#d1d5dc] text-sm">PrepNX.com - Google Search</span>
        </div>
        
        {/* New Tab Button */}
        <button 
          title="New Tab"
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-[#303134] transition-colors"
        >
          <span className="text-[#99a1af] text-xl">+</span>
        </button>
      </div>

      {/* Browser Navigation Bar */}
      <div className="bg-[#303134] h-[66px] flex items-center px-4 gap-6 border-b border-[#5f6368]">
        {/* Navigation Buttons */}
        <div className="flex items-center gap-4">
          <button title="Go Back" className="text-[#99a1af] text-base hover:text-white transition-colors">←</button>
          <button title="Go Forward" className="text-[#99a1af] text-base hover:text-white transition-colors opacity-50">→</button>
          <button title="Reload Page" className="text-[#99a1af] text-base hover:text-white transition-colors">↻</button>
        </div>
        
        {/* URL Bar */}
        <div className="flex-1 max-w-3xl mx-auto">
          <div className="bg-[#202124] rounded-full px-6 py-3 flex items-center gap-3 border border-[#5f6368] transition-colors">
            <Search className="w-4 h-4 text-[#99a1af]" />
            <input 
              type="text" 
              value="PrepNX.com"
              readOnly
              title="Browser Address Bar"
              className="flex-1 bg-transparent text-white text-sm outline-none"
            />
            <div className="w-4 h-4">
              <svg 
                className="block size-full" 
                fill="none" 
                preserveAspectRatio="none" 
                viewBox="0 0 15.9896 15.9896"
                role="img"
                aria-label="Secure site icon"
              >
                <g clipPath="url(#clip0_5_116)">
                  <path d={svgPaths.p13a94200} stroke="#99A1AF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33247" />
                </g>
                <defs>
                  <clipPath id="clip0_5_116">
                    <rect fill="white" height="15.9896" width="15.9896" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        
        {/* User Controls */}
        <div className="flex items-center gap-2">
          <button title="Customize and control Google Chrome" className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#5f6368] transition-colors">
            <span className="text-[#99a1af] text-lg">⋮</span>
          </button>
          <div className="w-8 h-8 rounded-full border border-[#5f6368] overflow-hidden" title="User Profile">
            <img src={imgImageUserProfile} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Search Header Section */}
      <div className="bg-white border-b border-[#e5e7eb] px-[234px]">
        <div className="pt-4 pb-0 px-6">
          {/* Google Logo and Search Bar */}
          <div className="flex items-center gap-8 mb-4">
            <div className="w-24 cursor-pointer" onClick={() => navigate('/')}>
              <GoogleLogo />
            </div>
            <div className="flex-1 max-w-2xl">
              <div className="bg-white rounded-full px-6 py-3 flex items-center gap-4 border border-[#dfe1e5] hover:shadow-md transition-shadow">
                <Search className="w-5 h-5 text-[#9AA0A6]" />
                <input 
                  type="text" 
                  value="PrepNX.com"
                  title="Search Query"
                  className="flex-1 text-base outline-none text-[#202124]"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-8">
            <button 
              className="flex items-center gap-2 pb-3 border-b-[3px] border-[#2463EB] text-[#2463EB]"
              title="Filter by All results"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="text-sm font-medium">All</span>
            </button>
            <button 
              className="flex items-center gap-2 pb-3 text-[#5f6368] hover:text-[#202124]"
              title="Filter by Images"
            >
              <span className="text-sm">Images</span>
            </button>
            <button 
              className="flex items-center gap-2 pb-3 text-[#5f6368] hover:text-[#202124]"
              title="Filter by Videos"
            >
              <span className="text-sm">Videos</span>
            </button>
            <button 
              className="flex items-center gap-2 pb-3 text-[#5f6368] hover:text-[#202124]"
              title="Filter by News"
            >
              <span className="text-sm">News</span>
            </button>
            <button 
              className="flex items-center gap-2 pb-3 text-[#5f6368] hover:text-[#202124]"
              title="More search filters"
            >
              <span className="text-sm">More</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area - Results */}
      <div className="flex-1 bg-white overflow-y-auto scrollbar-hide">
        <div className="px-[234px] py-6">
          <div className="px-6">
            {isLoading ? (
              /* Loading State */
              <div className="space-y-8 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-64 mb-6"></div>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-48"></div>
                    <div className="h-6 bg-gray-200 rounded w-full max-w-2xl"></div>
                    <div className="h-4 bg-gray-200 rounded w-full max-w-xl"></div>
                    <div className="h-4 bg-gray-200 rounded w-full max-w-lg"></div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                {/* Results Count */}
                <p className={`text-sm text-[#70757a] mb-6 transition-all duration-500 ${showResults ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                  About 1,240,000 results (0.48 seconds)
                </p>

                {/* Search Results */}
                <div className="space-y-8">
                  {searchResults.map((result, index) => (
                    <div 
                      key={index}
                      className={`transition-all duration-500 ${showResults ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    >
                      <SearchResult {...result} isFirst={index === 0} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchResult({ url, title, description, isFirst }: { url: string; title: string; description: string; isFirst: boolean }) {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isFirst) {
      navigate('/signin');
    }
  };

  return (
    <div className={`max-w-2xl ${isFirst ? 'bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] border border-[#2463EB]/20 rounded-lg p-5' : ''}`}>
      {/* URL Breadcrumb */}
      <div className="flex items-center gap-2 mb-1">
        <div className={`w-7 h-7 rounded-full flex items-center justify-center ${isFirst ? 'bg-gradient-to-br from-[#2463EB] to-[#1E40AF]' : 'bg-[#DBEAFE]'}`}>
          <span className={`text-xs font-semibold ${isFirst ? 'text-white' : 'text-[#2463EB]'}`}>P</span>
        </div>
        <div className="flex flex-col">
          <span className={`text-sm ${isFirst ? 'text-[#374151] font-medium' : 'text-[#202124]'}`}>
            {isFirst ? 'prepnx.com' : url.replace('https://', '')}
          </span>
        </div>
      </div>

      {/* Title */}
      <button 
        onClick={handleClick} 
        title={`View details for ${title}`}
        className={`block text-left w-full ${isFirst ? 'cursor-pointer' : ''}`}
      >
        <h3 className={`text-xl hover:underline mb-1 ${isFirst ? 'text-[#2463EB] font-medium' : 'text-[#1a0dab]'}`}>
          {title}
        </h3>
      </button>

      {/* Description */}
      <p className={`text-sm leading-relaxed ${isFirst ? 'text-[#4d5156]' : 'text-[#4d5156]'}`}>
        {description}
      </p>
      
      {isFirst && (
        <div className="mt-3 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#2463EB]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#2463EB]">Official Website</span>
        </div>
      )}
    </div>
  );
}