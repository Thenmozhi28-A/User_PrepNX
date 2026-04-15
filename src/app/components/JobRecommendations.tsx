import {
  MapPin,
  Calendar,
  Users,
  Target,
  Bookmark,
  ExternalLink,
  Tag,
  Briefcase,
  RefreshCw,
  GraduationCap,
  Loader2,
} from "lucide-react";
import { useGetRecommendationsQuery } from "../../api/examAlertApi";

interface JobRecommendation {
  _id: string;
  title: string;
  organization: string;
  qualification: string;
  vacancies: string;
  location: string;
  last_date: string;
  match_score: number;
  category: string;
  apply_url: string;
  isBookmarked?: boolean;
}

export default function JobRecommendations() {
  const { data, isLoading, isError, refetch } = useGetRecommendationsQuery({
    pageNo: 1,
    pageSize: 10,
    paginationRequired: true,
  });

  const jobs = data?.recommendations || [];

  const getSuitabilityStyle = (score: number) => {
    if (score >= 80) return "bg-[#FDF2F8] text-[#DB2777] border border-[#FCE7F3]";
    if (score >= 60) return "bg-[#DBEAFE] text-[#2563EB] border border-[#BFDBFE]";
    return "bg-[#FFFBEB] text-[#D97706] border border-[#FEF3C7]";
  };

  const getSuitabilityLabel = (score: number) => {
    if (score >= 80) return "Best Match";
    if (score >= 60) return "Good Match";
    return "Potential Match";
  };

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12">
        <Loader2 className="w-12 h-12 text-[#8B5CF6] animate-spin mb-4" />
        <p className="text-lg text-[#6B7280] font-medium">Fetching personalized recommendations...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
          <RefreshCw className="w-8 h-8 text-red-500" />
        </div>
        <h3 className="text-xl font-bold text-[#1F2937] mb-2">Failed to load recommendations</h3>
        <p className="text-[#6B7280] mb-6">Something went wrong while fetching jobs for you. Please try again.</p>
        <button 
          onClick={() => refetch()}
          className="px-6 py-2.5 bg-[#8B5CF6] text-white rounded-xl font-bold hover:bg-[#7C3AED] transition-all shadow-md"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#F9FAFB] via-white to-[#F3F4F6] h-full overflow-y-auto scrollbar-hide">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Header with Refresh Profile link */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-xl font-bold text-[#1F2937]">
            {data?.total_recommendations || 0} jobs matched based on your profile
          </h1>
          <button 
            onClick={() => refetch()}
            title="Refresh Profile Recommendations"
            className="flex items-center gap-2 text-[#8B5CF6] hover:text-[#7C3AED] transition-colors group px-4 py-2 bg-purple-50 rounded-xl font-bold text-sm"
          >
            <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            <span>Refresh Profile</span>
          </button>
        </div>

        {/* Job Listing Cards */}
        <div className="space-y-8">
          {jobs.length > 0 ? (
            jobs.map((job: JobRecommendation) => (
              <div
                key={job._id}
                className="bg-white rounded-3xl border border-[#E5E7EB] hover:border-[#8B5CF6] hover:shadow-xl transition-all duration-300 p-8"
              >
                {/* Header Section */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start gap-5 flex-1">
                    {/* Icon - Purple Gradient */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100/50 flex items-center justify-center flex-shrink-0 border border-purple-100">
                      <GraduationCap className="w-7 h-7 text-[#8B5CF6]" />
                    </div>

                    {/* Title and Organization */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-[#1F2937] mb-2 leading-relaxed">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-[#6B7280] font-medium">
                        <Briefcase className="w-4 h-4 text-[#8B5CF6]" />
                        <span>{job.organization}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side Actions */}
                  <div className="flex items-center gap-3 flex-shrink-0 ml-6">
                    <button
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                        job.isBookmarked
                          ? "bg-[#FEF3C7] border border-[#FCD34D]"
                          : "bg-white border border-[#E5E7EB] hover:bg-purple-50 hover:border-purple-200"
                      }`}
                      title={job.isBookmarked ? "Remove bookmark" : "Bookmark job"}
                    >
                      <Bookmark
                        className={`w-5 h-5 ${
                          job.isBookmarked
                            ? "fill-[#F59E0B] text-[#F59E0B]"
                            : "text-[#9CA3AF]"
                        }`}
                      />
                    </button>
                    <a 
                      href={job.apply_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Apply for this job"
                      className="flex items-center gap-2 px-6 py-3 bg-[#F5F3FF] text-[#8B5CF6] rounded-xl text-sm font-bold hover:bg-[#8B5CF6] hover:text-white transition-all duration-300 shadow-sm"
                    >
                      Apply Now
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Suitability Badge */}
                <div className="mb-6">
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl shadow-sm ${getSuitabilityStyle(
                      job.match_score
                    )}`}
                  >
                    <Target className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wide">
                      {getSuitabilityLabel(job.match_score)}: {job.category} ({job.match_score}%)
                    </span>
                  </div>
                </div>

                {/* Job Details Section */}
                <div className="space-y-6">
                  {/* Vacancy & Location Info */}
                  <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                        <Users className="w-4 h-4 text-[#8B5CF6]" />
                      </div>
                      <span className="text-sm text-[#4B5563] font-bold">
                        {job.vacancies} Vacancies
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-[#8B5CF6]" />
                      </div>
                      <span className="text-sm text-[#4B5563] font-bold">
                        {job.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                        <Tag className="w-4 h-4 text-[#8B5CF6]" />
                      </div>
                      <span className="text-sm text-[#4B5563] font-bold">
                        {job.category}
                      </span>
                    </div>
                  </div>

                  {/* Qualification / Description */}
                  {job.qualification && (
                    <div className="p-5 bg-[#FAFBFC] rounded-2xl border border-[#E5E7EB]">
                      <p className="text-xs font-bold text-[#6B7280] mb-2 uppercase tracking-[0.1em]">Qualification / Specifics</p>
                      <p className="text-sm text-[#4B5563] leading-relaxed font-medium">{job.qualification}</p>
                    </div>
                  )}

                  {/* Application Deadline */}
                  <div className="pt-6 border-t border-[#F3F4F6]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-[#8B5CF6]" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-0.5">
                            APPLICATION DEADLINE
                          </div>
                          <p className="text-[#1F2937] font-bold">
                            {job.last_date}
                          </p>
                        </div>
                      </div>
                      <a 
                        href={job.apply_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View Job Details"
                        className="flex items-center gap-1 text-sm text-[#8B5CF6] hover:text-[#7C3AED] font-bold hover:underline transition-colors"
                      >
                        <span>View Details</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-24 bg-white rounded-[2.5rem] border border-dashed border-gray-200">
              <div className="w-24 h-24 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">No recommendations found</h3>
              <p className="text-gray-500 max-w-xs mx-auto mt-3 font-medium">Try updating your profile or refreshing to see new matches tailored for you.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}