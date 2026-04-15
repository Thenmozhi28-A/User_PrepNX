import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  Search,
  Bell,
  Settings,
  Bot,
  Briefcase,
  AlertTriangle,
  MessageSquare,
  Brain,
  BookOpen,
  Mic,
  FileCheck,
  Newspaper,
  ClipboardCheck,
  User,
  Key,
  LogOut,
  ChevronDown,
} from "lucide-react";
import AITutor from "../app/components/AITutor";
import Schemes from "../app/components/Schemes";
import ExamAlert from "../app/components/ExamAlert";
import MyProfile from "../pages/MyProfile";
import GovernmentJobs from "../app/components/GovernmentJobs";
import ExamBot from "../app/components/ExamBot";
import Aptitude from "../app/components/Aptitude";
import MockInterview from "../app/components/MockInterview";
import AnswerEvaluation from "../app/components/AnswerEvaluation";
import MockTest from "../app/components/MockTest";
import { useGetProfileQuery } from "../api/profileApi";
import { useGetNotificationsQuery } from "../api/notificationApi";
import { useAuth } from "../app/context/AuthContext";

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("ai-tutor");
  const [searchQuery, setSearchQuery] = useState("");
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Check if redirected from /profile route
  useEffect(() => {
    const currentPath = location.pathname;
    if (currentPath === "/profile") {
      setActiveMenu("my-profile");
    }
  }, [location]);

  const { user: authUser, token } = useAuth();
  const { data: profileData, refetch: refetchProfile } = useGetProfileQuery();
  const activeToken = token || localStorage.getItem('token');
  const { data: notifData, refetch: refetchNotifs } = useGetNotificationsQuery(undefined, {
    skip: !activeToken
  });

  const user = profileData?.data || authUser || {
    name: "User",
    email: "",
    profilePicture: ""
  };

  const notifications = notifData?.data?.notifications || [];
  const unreadCount = notifData?.data?.unreadCount || 0;

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate("/login");
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Menu items with icons (same as before)
  const menuItems = [
    { id: "ai-tutor", label: "AI Tutor", icon: Bot },
    { id: "schemes", label: "Study Planner", icon: Briefcase },
    { id: "exam-alert", label: "Exam Alert", icon: AlertTriangle },
    { id: "exam-bot", label: "Exam Bot", icon: MessageSquare },
    { id: "aptitude", label: "Aptitude", icon: Brain },
    { id: "syllabus", label: "Syllabus", icon: BookOpen },
    { id: "mock-interview", label: "Mock Interview", icon: Mic },
    { id: "answer-evaluation", label: "Answer Evaluation", icon: FileCheck },
    { id: "current-affairs", label: "Current Affairs", icon: Newspaper },
    { id: "mock-test", label: "Mock Test", icon: ClipboardCheck },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between px-12 py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center">
              <span className="text-white text-lg font-semibold">P</span>
            </div>
            <div className="text-2xl font-semibold">
              <span className="bg-gradient-to-r from-[#2463EB] to-[#1E40AF] bg-clip-text text-transparent">Prep</span>
              <span className="text-[#1F2937]">NX</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for topics, subjects, or questions..."
                className="w-full pl-12 pr-4 py-2.5 rounded-full bg-[#F9FAFB] border border-[#E5E7EB] text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#2463EB] focus:ring-2 focus:ring-[#2463EB]/20 transition-all font-outfit"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 justify-end font-outfit">
            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => {
                  const nextState = !showNotifDropdown;
                  setShowNotifDropdown(nextState);
                  if (nextState) refetchNotifs();
                }}
                title="View Notifications"
                className={`relative w-10 h-10 rounded-lg flex items-center justify-center transition-all ${showNotifDropdown ? 'bg-[#DBEAFE]' : 'bg-[#F3F4F6] hover:bg-[#E5E7EB]'
                  }`}
              >
                <Bell className={`w-5 h-5 ${showNotifDropdown ? 'text-[#2463EB]' : 'text-[#6B7280]'}`} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4444] rounded-full border-2 border-white"></span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifDropdown && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-2xl border border-[#E5E7EB] shadow-xl z-50 overflow-hidden transform origin-top-right transition-all">
                  <div className="px-5 py-4 border-b border-[#F3F4F6] flex items-center justify-between">
                    <h3 className="font-semibold text-[#1F2937]">Notifications</h3>
                    {unreadCount > 0 && (
                      <span className="text-xs font-medium text-[#2463EB] bg-[#EFF6FF] px-2 py-0.5 rounded-full">
                        {unreadCount} New
                      </span>
                    )}
                  </div>

                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-8 py-12 text-center">
                        <div className="w-16 h-16 bg-[#F9FAFB] rounded-full flex items-center justify-center mx-auto mb-4">
                          <Bell className="w-8 h-8 text-[#D1D5DB]" />
                        </div>
                        <h4 className="text-[#1F2937] font-semibold mb-1">No notifications yet</h4>
                        <p className="text-[#6B7280] text-sm">We'll let you know when something important happens.</p>
                      </div>
                    ) : (
                      <div className="divide-y divide-[#F3F4F6]">
                        {notifications.map((notif: any) => (
                          <button
                            key={notif.id}
                            className="w-full px-5 py-4 text-left hover:bg-[#F9FAFB] transition-all flex gap-3"
                          >
                            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${notif.read ? 'bg-transparent' : 'bg-[#2463EB]'}`} />
                            <div>
                              <p className="text-sm font-medium text-[#1F2937]">{notif.title}</p>
                              <p className="text-xs text-[#6B7280] mt-1">{notif.message}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <button
              title="Settings"
              className="w-10 h-10 rounded-lg bg-[#F3F4F6] flex items-center justify-center hover:bg-[#E5E7EB] transition-all"
            >
              <Settings className="w-5 h-5 text-[#6B7280]" />
            </button>

            {/* User Profile */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => {
                  const nextState = !showUserDropdown;
                  setShowUserDropdown(nextState);
                  if (nextState) refetchProfile();
                }}
                className="flex items-center gap-2.5 pl-2 pr-3 py-2 rounded-lg bg-[#F9FAFB] hover:bg-[#F3F4F6] transition-all"
              >
                <img
                  src={user.profilePic || user.profileImage || user.profilePicture || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.name)}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 bg-gray-100"
                />
                <div className="text-left min-w-0">
                  <div className="text-[#1F2937] font-semibold text-sm leading-tight truncate">
                    {user.name}
                  </div>
                  <div className="text-[#6B7280] text-xs leading-tight mt-0.5 truncate">
                    {user.email}
                  </div>
                </div>
                <ChevronDown className={`w-4 h-4 text-[#6B7280] transition-transform duration-200 ${showUserDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {showUserDropdown && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-[#E5E7EB] shadow-lg py-2 z-50">
                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      setActiveMenu("my-profile");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#F9FAFB] transition-all"
                  >
                    <User className="w-4 h-4 text-[#6B7280]" />
                    <span className="text-sm font-medium text-[#1F2937]">My Profile</span>
                  </button>
                  {/* <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      // Navigate to change password page
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#F9FAFB] transition-all"
                  >
                    <Key className="w-4 h-4 text-[#6B7280]" />
                    <span className="text-sm font-medium text-[#1F2937]">Change Password</span>
                  </button> */}
                  <div className="h-px bg-[#E5E7EB] my-2"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-red-50 transition-all"
                  >
                    <LogOut className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-medium text-red-600">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Menu Section */}
      <nav className="bg-gradient-to-r from-[#FAFBFC] via-white to-[#FAFBFC] border-b border-dashed border-[#D1D5DB]">
        <div className="flex items-center justify-center px-12 py-4 gap-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`flex items-center gap-2.5 px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 ease-in-out whitespace-nowrap transform hover:scale-105 ${isActive
                  ? "bg-gradient-to-r from-[#DBEAFE] to-[#BFDBFE] text-[#2463EB] scale-105"
                  : "text-[#6B7280] hover:text-[#2463EB] hover:bg-gradient-to-r hover:from-[#EEF2FF] hover:to-[#E0E7FF]"
                  }`}
              >
                <Icon
                  className={`w-4 h-4 transition-transform duration-300 ${isActive ? "scale-110" : ""}`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      {activeMenu === "ai-tutor" ? (
        <div className="h-[calc(100vh-170px)] p-6">
          <AITutor />
        </div>
      ) : activeMenu === "schemes" ? (
        <div className="h-[calc(100vh-170px)]">
          <Schemes />
        </div>
      ) : activeMenu === "exam-alert" ? (
        <div className="h-[calc(100vh-170px)]">
          <ExamAlert />
        </div>
      ) : activeMenu === "my-profile" ? (
        <div className="h-[calc(100vh-170px)]">
          <MyProfile />
        </div>
      ) : activeMenu === "job-recommendations" ? (
        <div className="h-[calc(100vh-170px)]">
          <GovernmentJobs />
        </div>
      ) : activeMenu === "exam-bot" ? (
        <div className="h-[calc(100vh-170px)] p-6">
          <ExamBot />
        </div>
      ) : activeMenu === "aptitude" ? (
        <div className="h-[calc(100vh-170px)] p-6">
          <Aptitude />
        </div>
      ) : activeMenu === "mock-interview" ? (
        <div className="h-[calc(100vh-170px)] p-6">
          <MockInterview />
        </div>
      ) : activeMenu === "answer-evaluation" ? (
        <div className="h-[calc(100vh-170px)] p-6">
          <AnswerEvaluation />
        </div>
      ) : activeMenu === "mock-test" ? (
        <div className="h-[calc(100vh-170px)] p-6">
          <MockTest />
        </div>
      ) : (
        <main className="p-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-20">
              <div className="mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2463EB] to-[#1E40AF] flex items-center justify-center mx-auto">
                  <span className="text-white text-2xl font-semibold">
                    {menuItems.find((m) => m.id === activeMenu)
                      ?.icon &&
                      (() => {
                        const ActiveIcon = menuItems.find(
                          (m) => m.id === activeMenu,
                        )!.icon;
                        return (
                          <ActiveIcon className="w-10 h-10" />
                        );
                      })()}
                  </span>
                </div>
              </div>
              <h2 className="text-3xl font-semibold text-[#1F2937] mb-4">
                {
                  menuItems.find((m) => m.id === activeMenu)
                    ?.label
                }
              </h2>
              <p className="text-[#6B7280] text-lg">
                Content for this section coming soon...
              </p>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
