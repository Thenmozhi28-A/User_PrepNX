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
  RefreshCw,
  GraduationCap,
  ChevronDown,
  Filter,
  Loader2,
} from "lucide-react";
import {
  useGetGovernmentJobsQuery,
  useGetDepartmentsQuery
} from "../../api/examAlertApi";

interface Job {
  _id: string;
  title: string;
  organization: string;
  vacancies: string;
  location: string;
  last_date: string;
  category: string;
  department: string;
  apply_url: string;
  isBookmarked?: boolean;
  match_score?: number | null;
}

export default function GovernmentJobs() {
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  // Fetch departments
  const { data: deptData, isLoading: isDeptsLoading } = useGetDepartmentsQuery({ category: 'Government' });
  const departments = deptData?.departments || [];

  // Fetch jobs
  const {
    data: jobsData,
    isLoading: isJobsLoading,
    isFetching,
    isError,
    refetch
  } = useGetGovernmentJobsQuery({
    pageNo: 1,
    pageSize: 50,
    paginationRequired: true,
    department: selectedDepartment
  });

  const jobs = jobsData?.items || [];

  const getSuitabilityStyle = (score: number | null | undefined) => {
    if (!score) return "bg-gray-100 text-[#6B7280]";
    if (score >= 80) return "bg-[#FDF2F8] text-[#DB2777] border border-[#FCE7F3]";
    if (score >= 60) return "bg-[#DBEAFE] text-[#2563EB] border border-[#BFDBFE]";
    return "bg-[#FFFBEB] text-[#D97706] border border-[#FEF3C7]";
  };

  const getSuitabilityLabel = (score: number | null | undefined) => {
    if (!score) return "Government";
    if (score >= 80) return "Best Match";
    if (score >= 60) return "Good Match";
    return "Potential Match";
  };

  // Local filtering
  const filteredJobs = jobs.filter((job: Job) => {
    const matchesDepartment = selectedDepartment === "all" || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === "all" || job.location === selectedLocation;
    return matchesDepartment && matchesLocation;
  });

  if (isJobsLoading && !isFetching) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12">
        <Loader2 className="w-12 h-12 text-[#2463EB] animate-spin mb-4" />
        <p className="text-lg text-[#6B7280] font-medium">Fetching government job alerts...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#F9FAFB] via-white to-[#F3F4F6] h-full overflow-y-auto scrollbar-hide">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Government Tab Filters */}
        <div className="mb-10 p-6 bg-white rounded-[2rem] border border-[#E5E7EB] shadow-sm">
          {/* Filter Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3 text-[#1F2937]">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Filter className="w-5 h-5 text-[#2463EB]" />
              </div>
              <span className="text-lg font-bold">Filter by Location and Department</span>
            </div>
            {isFetching && (
              <div className="flex items-center gap-2 text-sm text-[#2463EB] animate-pulse font-bold">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Updating...
              </div>
            )}
          </div>

          {/* Filter Controls - 3 Equal Width Items */}
          <div className="grid grid-cols-3 gap-6">
            {/* Department Filter */}
            <div className="relative">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                title="Filter by Department"
                disabled={isDeptsLoading}
                className="w-full appearance-none px-5 py-3.5 rounded-2xl bg-[#FAFBFC] border border-[#E5E7EB] text-sm text-[#1F2937] font-bold focus:outline-none focus:border-[#2463EB] focus:ring-4 focus:ring-[#2463EB]/10 transition-all cursor-pointer disabled:opacity-50"
              >
                <option value="all">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] pointer-events-none" />
            </div>

            {/* Location Filter */}
            <div className="relative">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                title="Filter by Location"
                className="w-full appearance-none px-5 py-3.5 rounded-2xl bg-[#FAFBFC] border border-[#E5E7EB] text-sm text-[#1F2937] font-bold focus:outline-none focus:border-[#2463EB] focus:ring-4 focus:ring-[#2463EB]/10 transition-all cursor-pointer"
              >
                <option value="all">All Locations</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="All India">All India</option>
                <option value="Delhi">Delhi</option>
                <option value="Multiple Cities">Multiple Cities</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] pointer-events-none" />
            </div>

            {/* Refresh Jobs Button */}
            <button
              onClick={() => refetch()}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#EEF2FF] text-[#2463EB] font-bold text-sm hover:bg-[#2463EB] hover:text-white transition-all duration-300 group shadow-sm"
              title="Refresh Government Job Listings"
            >
              <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              <span>Refresh Jobs</span>
            </button>
          </div>
        </div>

        {isError && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center mb-10">
            <h3 className="text-red-700 font-bold text-lg mb-2">Could not load jobs</h3>
            <p className="text-red-600 text-sm mb-6">Please check your connection and try again.</p>
            <button
              onClick={() => refetch()}
              className="px-8 py-3 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition shadow-md"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Government Job Cards */}
        <div className="space-y-8">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job: Job) => (
              <JobCard
                key={job._id}
                job={job}
                onToggleBookmark={() => { }} // Placeholder for now
                getSuitabilityStyle={getSuitabilityStyle}
                getSuitabilityLabel={getSuitabilityLabel}
              />
            ))
          ) : (
            !isJobsLoading && (
              <div className="text-center py-24 bg-white rounded-[2.5rem] border border-dashed border-gray-200">
                <div className="w-24 h-24 rounded-3xl bg-gray-50 flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-12 h-12 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  No jobs found
                </h3>
                <p className="text-sm text-gray-500 font-medium">
                  Try adjusting your filters or location to see more government opportunities
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

// Job Card Component
interface JobCardProps {
  job: Job;
  onToggleBookmark: (jobId: string) => void;
  getSuitabilityStyle: (score: number | null | undefined) => string;
  getSuitabilityLabel: (score: number | null | undefined) => string;
}

function JobCard({ job, onToggleBookmark, getSuitabilityStyle, getSuitabilityLabel }: JobCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] hover:border-[#2463EB] hover:shadow-xl transition-all duration-300 p-8">
      {/* Header Section */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-5 flex-1">
          {/* Icon - Blue Theme */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center flex-shrink-0 border border-blue-100">
            <GraduationCap className="w-7 h-7 text-[#2463EB]" />
          </div>

          {/* Title and Organization */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-[#1F2937] mb-2 leading-relaxed">
              {job.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-[#6B7280] font-bold">
              <Briefcase className="w-4 h-4 text-[#2463EB]" />
              <span>{job.organization}</span>
            </div>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 flex-shrink-0 ml-6">
          <button
            onClick={() => onToggleBookmark(job._id)}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${job.isBookmarked
                ? "bg-[#FEF3C7] border border-[#FCD34D]"
                : "bg-white border border-[#E5E7EB] hover:bg-blue-50 hover:border-blue-200"
              }`}
            title={job.isBookmarked ? "Remove bookmark" : "Bookmark job"}
          >
            <Bookmark
              className={`w-5 h-5 ${job.isBookmarked
                  ? "fill-[#F59E0B] text-[#F59E0B]"
                  : "text-[#9CA3AF]"
                }`}
            />
          </button>
          <a
            href={job.apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-[#EEF2FF] text-[#2463EB] rounded-xl text-sm font-bold hover:bg-[#2463EB] hover:text-white transition-all duration-300 shadow-sm"
            title={`Apply to ${job.title}`}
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
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-[#2463EB]" />
            </div>
            <span className="text-sm text-[#4B5563] font-bold">
              {job.vacancies} Vacancies
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#2463EB]" />
            </div>
            <span className="text-sm text-[#4B5563] font-bold">
              {job.location}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Tag className="w-4 h-4 text-[#2463EB]" />
            </div>
            <span className="text-sm text-[#4B5563] font-bold">
              {job.category}
            </span>
          </div>
        </div>

        {/* Application Deadline */}
        <div className="pt-6 border-t border-[#F3F4F6]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#2463EB]" />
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
              className="flex items-center gap-1 text-sm text-[#2463EB] hover:text-[#1E40AF] font-bold hover:underline transition-colors"
              title={`View complete details for ${job.title}`}
            >
              <span>View Details</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}