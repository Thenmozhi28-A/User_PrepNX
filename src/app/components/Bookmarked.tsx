import { useState } from "react";
import {
  MapPin,
  Calendar,
  Users,
  Target,
  Bookmark,
  ExternalLink,
  Tag,
  Briefcase,
  Building2,
  GraduationCap,
  BookOpen,
  DollarSign,
  Sparkles,
  X,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useGetBookmarksQuery } from "../../api/examAlertApi";

type BookmarkType = "all" | "for-you" | "government" | "corporate" | "higher-studies";

interface BookmarkedItem {
  _id: string;
  category: string; // The API uses the broad category (e.g., 'Government', 'Corporate', 'Higher Studies')
  title: string;
  organization: string;
  location: string;
  last_date: string;
  department: string;
  match_score?: number | null;
  vacancies?: string;
  salary_range?: string;
  experience_required?: string;
  apply_url: string;
  qualification?: string;
  isBookmarked?: boolean;
}

export default function Bookmarked() {
  const [activeFilter, setActiveFilter] = useState<BookmarkType>("all");

  const { 
    data: bookmarksData, 
    isLoading, 
    isFetching,
    isError, 
    refetch 
  } = useGetBookmarksQuery({
    pageNo: 1,
    pageSize: 50,
    paginationRequired: true
  });

  const allBookmarks = bookmarksData?.items || [];

  // Map API category to BookmarkType for filtering
  const mapCategoryToType = (category: string): BookmarkType => {
    const cat = category?.toLowerCase();
    if (cat === "government") return "government";
    if (cat === "corporate") return "corporate";
    if (cat === "higher studies" || cat === "higher-studies") return "higher-studies";
    return "for-you"; // Default for recommendations
  };

  const removeBookmark = (itemId: string) => {
    // In a real app, this would trigger a DELETE API call
    console.log('Removing bookmark:', itemId);
  };

  const getSuitabilityStyle = (score: number | null | undefined) => {
    if (!score) return "bg-[#F3F4F6] text-[#6B7280]";
    if (score >= 80) return "bg-[#D1FAE5] text-[#059669]";
    if (score >= 60) return "bg-[#DBEAFE] text-[#2563EB]";
    return "bg-[#FEF3C7] text-[#D97706]";
  };

  const getSuitabilityLabel = (score: number | null | undefined) => {
    if (!score) return "Open Match";
    if (score >= 80) return "Best Match";
    if (score >= 60) return "Good Match";
    return "Potential Match";
  };

  const getTypeIcon = (type: BookmarkType) => {
    switch (type) {
      case "for-you":
        return Sparkles;
      case "government":
        return Briefcase;
      case "corporate":
        return Building2;
      case "higher-studies":
        return GraduationCap;
      default:
        return Bookmark;
    }
  };

  // Filter items based on active filter
  const filteredItems = allBookmarks.filter((item: BookmarkedItem) => {
    if (activeFilter === "all") return true;
    return mapCategoryToType(item.category) === activeFilter;
  });

  const filterBadges = [
    { id: "all" as BookmarkType, label: "All", count: allBookmarks.length },
    {
      id: "for-you" as BookmarkType,
      label: "For You",
      count: allBookmarks.filter((item: BookmarkedItem) => mapCategoryToType(item.category) === "for-you").length,
    },
    {
      id: "government" as BookmarkType,
      label: "Government",
      count: allBookmarks.filter((item: BookmarkedItem) => mapCategoryToType(item.category) === "government").length,
    },
    {
      id: "corporate" as BookmarkType,
      label: "Corporate",
      count: allBookmarks.filter((item: BookmarkedItem) => mapCategoryToType(item.category) === "corporate").length,
    },
    {
      id: "higher-studies" as BookmarkType,
      label: "Higher Studies",
      count: allBookmarks.filter((item: BookmarkedItem) => mapCategoryToType(item.category) === "higher-studies").length,
    },
  ];

  if (isLoading && !isFetching) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12">
        <Loader2 className="w-12 h-12 text-[#F59E0B] animate-spin mb-4" />
        <p className="text-lg text-[#6B7280] font-medium">Retrieving your bookmarks...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#F9FAFB] via-white to-[#F3F4F6] h-full overflow-y-auto scrollbar-hide">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-[#1F2937] mb-2 font-bold">
              Bookmarked Items
            </h2>
            <p className="text-sm font-medium text-[#6B7280]">
              All your saved opportunities in one place
            </p>
          </div>
          <button 
            onClick={() => refetch()}
            className="flex items-center gap-2 px-6 py-2.5 bg-white border border-[#E5E7EB] rounded-2xl text-sm font-bold text-[#6B7280] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-all shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Filter Badge Tabs */}
        <div className="flex items-center gap-4 mb-10 overflow-x-auto scrollbar-hide pb-2">
          {filterBadges.map((badge) => (
            <button
              key={badge.id}
              onClick={() => setActiveFilter(badge.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 whitespace-nowrap border-2 ${
                activeFilter === badge.id
                  ? "bg-[#F59E0B] text-white border-[#F59E0B] shadow-lg shadow-orange-100"
                  : "bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#F59E0B] hover:text-[#F59E0B]"
              }`}
            >
              <span>{badge.label}</span>
              <span
                className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                  activeFilter === badge.id
                    ? "bg-white/20 text-white"
                    : "bg-[#F3F4F6] text-[#6B7280]"
                }`}
              >
                {badge.count}
              </span>
            </button>
          ))}
        </div>

        {isError && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center mb-10">
            <h3 className="text-red-700 font-bold text-lg mb-2">Could not load bookmarks</h3>
            <p className="text-red-600 text-sm mb-6">Please try refreshing the page or try again later.</p>
            <button 
              onClick={() => refetch()}
              className="px-8 py-3 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition shadow-md"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Bookmarked Items List */}
        {filteredItems.length > 0 ? (
          <div className="space-y-8">
            {filteredItems.map((item: BookmarkedItem) => (
              <BookmarkedCard
                key={item._id}
                item={item}
                onRemove={removeBookmark}
                getSuitabilityStyle={getSuitabilityStyle}
                getSuitabilityLabel={getSuitabilityLabel}
                getTypeIcon={getTypeIcon}
                mapCategoryToType={mapCategoryToType}
              />
            ))}
          </div>
        ) : (
          !isLoading && (
            <div className="text-center py-24 bg-white rounded-[2.5rem] border border-dashed border-gray-200">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] flex items-center justify-center mx-auto mb-6 shadow-md border border-[#FDE68A]">
                <Bookmark className="w-12 h-12 text-[#F59E0B]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1F2937] mb-3">
                No bookmarks found
              </h3>
              <p className="text-[#6B7280] max-w-md mx-auto font-medium">
                {activeFilter === "all"
                  ? "Start exploring opportunities and bookmark the ones you're interested in"
                  : `No bookmarks found in the ${
                      filterBadges.find((b) => b.id === activeFilter)?.label
                    } category`}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

// Bookmarked Card Component
interface BookmarkedCardProps {
  item: BookmarkedItem;
  onRemove: (itemId: string) => void;
  getSuitabilityStyle: (score: number | null | undefined) => string;
  getSuitabilityLabel: (score: number | null | undefined) => string;
  getTypeIcon: (type: BookmarkType) => any;
  mapCategoryToType: (category: string) => BookmarkType;
}

function BookmarkedCard({
  item,
  onRemove,
  getSuitabilityStyle,
  getSuitabilityLabel,
  getTypeIcon,
  mapCategoryToType,
}: BookmarkedCardProps) {
  const type = mapCategoryToType(item.category);
  const Icon = getTypeIcon(type);

  return (
    <div className="bg-white rounded-3xl border border-[#E5E7EB] hover:border-[#F59E0B] hover:shadow-xl transition-all duration-300 p-8">
      {/* Header Section */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-5 flex-1">
          {/* Icon with consistent light background */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center flex-shrink-0 border border-orange-100 shadow-sm">
            <Icon className="w-7 h-7 text-[#F59E0B]" />
          </div>

          {/* Title and Organization */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-[#1F2937] mb-2 leading-relaxed">
              {item.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-[#6B7280] font-bold">
              {type === "higher-studies" ? (
                <BookOpen className="w-4 h-4 text-[#F59E0B]" />
              ) : (
                <Briefcase className="w-4 h-4 text-[#F59E0B]" />
              )}
              <span>{item.organization}</span>
            </div>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 flex-shrink-0 ml-6">
          <button
            onClick={() => onRemove(item._id)}
            className="w-11 h-11 rounded-xl bg-white border border-[#E5E7EB] hover:bg-red-50 hover:border-red-200 flex items-center justify-center transition-all group shadow-sm"
            title="Remove bookmark"
          >
            <X className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#EF4444]" />
          </button>
          <a 
            href={item.apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-orange-50 text-[#F59E0B] rounded-xl text-sm font-bold hover:bg-[#F59E0B] hover:text-white transition-all duration-300 shadow-sm"
          >
            {type === "higher-studies" ? "Apply Now" : "View Details"}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Suitability Badge */}
      <div className="mb-6">
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl shadow-sm ${getSuitabilityStyle(
            item.match_score
          )}`}
        >
          <Target className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wide">
            {getSuitabilityLabel(item.match_score)}: {item.department}
          </span>
        </div>
      </div>

      {/* Item Details Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-8 flex-wrap">
          {item.vacancies && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                <Users className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <span className="text-sm text-[#4B5563] font-bold">
                {item.vacancies}
              </span>
            </div>
          )}
          {item.salary_range && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <span className="text-sm text-[#4B5563] font-bold">
                {item.salary_range}
              </span>
            </div>
          )}
          {item.experience_required && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <span className="text-sm text-[#4B5563] font-bold">
                {item.experience_required}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <span className="text-sm text-[#4B5563] font-bold">
              {item.location}
            </span>
          </div>
        </div>

        {/* Qualification / Requirements */}
        {item.qualification && (
          <div className="p-5 bg-[#FAFBFC] rounded-2xl border border-[#E5E7EB]">
             <p className="text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-2">ELIGIBILITY / REQUIREMENTS</p>
             <p className="text-sm text-[#4B5563] leading-relaxed font-medium">{item.qualification}</p>
          </div>
        )}

        {/* Application Deadline */}
        <div className="pt-6 border-t border-[#F3F4F6]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-0.5">
                  APPLICATION DEADLINE
                </div>
                <p className="text-[#1F2937] font-bold">
                  {item.last_date}
                </p>
              </div>
            </div>
            {/* Type Badge */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] shadow-sm">
              <Tag className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wide capitalize">
                {badgeLabel(type)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function badgeLabel(type: BookmarkType) {
  if (type === 'for-you') return "For You";
  if (type === 'higher-studies') return "Higher Studies";
  return type.charAt(0).toUpperCase() + type.slice(1);
}