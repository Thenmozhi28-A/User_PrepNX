import { Search, Sparkles } from 'lucide-react';
import imgImageUserProfile from "../assets/0d5da6ab018faf09b0940ac3e0ab4d6d514c431f.png";
import GoogleLogo from "../imports/Container";
import { useNavigate } from 'react-router';

export default function PrepNXSearch() {
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate('/search?q=PrepNX.com');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Browser Chrome - Top Tab Bar */}
      <div className="bg-[#202124] h-[52px] flex items-center px-4 gap-3">
        {/* Window Controls */}
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        
        {/* Active Tab */}
        <div className="bg-[#303134] rounded-t-lg px-4 py-2 flex items-center gap-2 min-w-[200px]">
          <Search className="w-4 h-4 text-[#99a1af]" />
          <span className="text-[#d1d5dc] text-sm">PrepNX Search</span>
        </div>
        
        {/* New Tab Button */}
        <div className="w-8 h-8 flex items-center justify-center rounded">
          <span className="text-[#99a1af] text-xl">+</span>
        </div>
      </div>

      {/* Browser Navigation Bar */}
      <div className="bg-[#303134] h-[66px] flex items-center px-4 gap-6">
        {/* Navigation Buttons */}
        <div className="flex items-center gap-4">
          <button className="text-[#99a1af] text-base hover:text-white transition-colors" title="Go Back">←</button>
          <button className="text-[#99a1af] text-base hover:text-white transition-colors" title="Go Forward">→</button>
          <button className="text-[#99a1af] text-base hover:text-white transition-colors" title="Reload Page">↻</button>
        </div>
        
        {/* URL Bar */}
        <div className="flex-1 max-w-3xl mx-auto">
          <div className="bg-[#202124] rounded-full px-6 py-3 flex items-center gap-3 border border-transparent hover:border-[#5f6368] transition-colors">
            <Search className="w-4 h-4 text-[#99a1af]" />
            <input 
              type="text" 
              placeholder="Search PrepNX or ask AI anything..." 
              className="flex-1 bg-transparent text-[#d1d5dc] text-sm outline-none placeholder:text-[#6a7282]"
              title="Browser URL Input"
            />
          </div>
        </div>
        
        {/* User Controls */}
        <div className="flex items-center gap-2">
          <button 
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#5f6368] transition-colors"
            title="Browser Settings"
          >
            <span className="text-[#99a1af] text-lg">⋮</span>
          </button>
          <div className="w-8 h-8 rounded-full border border-[#5f6368] overflow-hidden" title="User Profile">
            <img src={imgImageUserProfile} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center bg-white px-4">
        {/* Google Logo */}
        <div className="mb-12 w-[272px]">
          <GoogleLogo />
        </div>

        {/* Search Box */}
        <div className="w-full max-w-2xl mb-8">
          <div className="bg-white rounded-full px-6 py-4 flex items-center gap-4 border border-[#E5E7EB] hover:border-[#2463EB]/30 hover:shadow-lg hover:shadow-[#2463EB]/10 transition-all duration-200">
            <Search className="w-5 h-5 text-[#9CA3AF]" />
            <input 
              type="text" 
              placeholder="PrepNX.com" 
              className="flex-1 text-base outline-none placeholder:text-[#374151]"
              onKeyPress={handleKeyPress}
              title="Search Input Field"
            />
            <button 
              onClick={handleSearch}
              title="Search with AI"
              className="w-8 h-8 flex items-center justify-center rounded bg-gradient-to-r from-[#2463EB] to-[#1E40AF] hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button 
            onClick={handleSearch}
            title="Execute Smart Search"
            className="px-6 py-3 bg-[#F3F4F6] text-[#374151] rounded-lg hover:bg-[#DBEAFE] hover:text-[#2463EB] hover:border-[#2463EB]/20 border border-transparent transition-all font-medium text-sm"
          >
            Smart Search
          </button>
          <button 
            onClick={handleSearch}
            title="Start AI Tutor Session"
            className="px-6 py-3 bg-gradient-to-r from-[#2463EB] to-[#1E40AF] text-white rounded-lg hover:from-[#1D4ED8] hover:to-[#1E3A8A] transition-all font-medium text-sm"
          >
            AI Tutor
          </button>
        </div>
      </div>
    </div>
  );
}