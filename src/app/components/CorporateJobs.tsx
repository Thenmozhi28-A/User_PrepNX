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
  Building2,
  ChevronDown,
  Filter,
  Loader2,
} from "lucide-react";
import { 
  useGetCorporateJobsQuery, 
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
  qualification?: string;
}

export default function CorporateJobs() {
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  // Fetch departments for Corporate
  const { data: deptData, isLoading: isDeptsLoading } = useGetDepartmentsQuery({ category: 'Corporate' });
  const departments = deptData?.departments || [];

  // Fetch jobs
  const { 
    data: jobsData, 
    isLoading: isJobsLoading, 
    isFetching,
    isError, 
    refetch 
  } = useGetCorporateJobsQuery({
    pageNo: 1,
    pageSize: 50,
    paginationRequired: true,
    department: selectedDepartment
  });

  const jobs = jobsData?.items || [];

  const getSuitabilityStyle = (score: number | null | undefined) => {
    if (!score) return "bg-[#F3F4F6] text-[#6B7280]";
    if (score >= 80) return "bg-[#D1FAE5] text-[#059669]";
    if (score >= 60) return "bg-[#DBEAFE] text-[#2563EB]";
    return "bg-[#FEF3C7] text-[#D97706]";
  };

  const getSuitabilityLabel = (score: number | null | undefined) => {
    if (!score) return "Corporate";
    if (score >= 80) return "Best Match";
    if (score >= 60) return "Good Match";
    return "Potential Match";
  };

  // Local filtering for both department and location on top of API results to ensure UI updates immediately
  const filteredJobs = jobs.filter((job: Job) => {
    const matchesDepartment = selectedDepartment === "all" || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === "all" || job.location === selectedLocation;
    return matchesDepartment && matchesLocation;
  });

  if (isJobsLoading && !isFetching) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12">
        <Loader2 className="w-12 h-12 text-[#059669] animate-spin mb-4" />
        <p className="text-lg text-[#6B7280] font-medium">Fetching corporate opportunities...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#F9FAFB] via-white to-[#F3F4F6] h-full overflow-y-auto scrollbar-hide">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Corporate Jobs Filters */}
        <div className="mb-10 p-6 bg-white rounded-[2rem] border border-[#E5E7EB] shadow-sm">
          {/* Filter Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3 text-[#1F2937]">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Filter className="w-5 h-5 text-[#059669]" />
              </div>
              <span className="text-lg font-bold">Filter by Location and Industry</span>
            </div>
            {isFetching && (
              <div className="flex items-center gap-2 text-sm text-[#059669] animate-pulse font-bold">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Updating...
              </div>
            )}
          </div>

          {/* Filter Controls - 3 Equal Width Items */}
          <div className="grid grid-cols-3 gap-6">
            {/* Department (Industry) Filter */}
            <div className="relative">
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                title="Filter by Industry"
                disabled={isDeptsLoading}
                className="w-full appearance-none px-5 py-3.5 rounded-2xl bg-[#FAFBFC] border border-[#E5E7EB] text-sm text-[#1F2937] font-bold focus:outline-none focus:border-[#059669] focus:ring-4 focus:ring-[#059669]/10 transition-all cursor-pointer disabled:opacity-50"
              >
                <option value="all">All Industries</option>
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
                className="w-full appearance-none px-5 py-3.5 rounded-2xl bg-[#FAFBFC] border border-[#E5E7EB] text-sm text-[#1F2937] font-bold focus:outline-none focus:border-[#059669] focus:ring-4 focus:ring-[#059669]/10 transition-all cursor-pointer"
              >
                <option value="all">All Locations</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
                <option value="Chennai">Chennai</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] pointer-events-none" />
            </div>

            {/* Refresh Jobs Button */}
            <button 
              onClick={() => refetch()}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#ECFDF5] text-[#059669] font-bold text-sm hover:bg-[#059669] hover:text-white transition-all duration-300 group shadow-sm"
              title="Refresh Corporate Job Listings"
            >
              <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              <span>Refresh Jobs</span>
            </button>
          </div>
        </div>

        {isError && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center mb-10">
            <h3 className="text-red-700 font-bold text-lg mb-2">Could not load corporate jobs</h3>
            <p className="text-red-600 text-sm mb-6">Please check your connection and try again.</p>
            <button 
              onClick={() => refetch()}
              className="px-8 py-3 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition shadow-md"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Corporate Job Cards */}
        <div className="space-y-8">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job: Job) => (
              <JobCard
                key={job._id}
                job={job}
                onToggleBookmark={() => {}} // Placeholder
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
                  No corporate jobs found
                </h3>
                <p className="text-sm text-gray-500 font-medium font-medium">
                  Try adjusting your industry or location filters to discover private sector roles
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
    <div className="bg-white rounded-3xl border border-[#E5E7EB] hover:border-[#059669] hover:shadow-xl transition-all duration-300 p-8">
      {/* Header Section */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-5 flex-1">
          {/* Icon - Green Theme */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center flex-shrink-0 border border-emerald-100">
            <Building2 className="w-7 h-7 text-[#059669]" />
          </div>

          {/* Title and Organization */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-[#1F2937] mb-2 leading-relaxed">
              {job.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-[#6B7280] font-bold">
              <Briefcase className="w-4 h-4 text-[#059669]" />
              <span>{job.organization}</span>
            </div>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 flex-shrink-0 ml-6">
          <button
            onClick={() => onToggleBookmark(job._id)}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
              job.isBookmarked
                ? "bg-[#FEF3C7] border border-[#FCD34D]"
                : "bg-white border border-[#E5E7EB] hover:bg-emerald-50 hover:border-emerald-200"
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
            className="flex items-center gap-2 px-6 py-3 bg-[#ECFDF5] text-[#059669] rounded-xl text-sm font-bold hover:bg-[#059669] hover:text-white transition-all duration-300 shadow-sm"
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
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-[#059669]" />
            </div>
            <span className="text-sm text-[#4B5563] font-bold">
              {job.vacancies} Vacancies
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#059669]" />
            </div>
            <span className="text-sm text-[#4B5563] font-bold">
              {job.location}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Tag className="w-4 h-4 text-[#059669]" />
            </div>
            <span className="text-sm text-[#4B5563] font-bold">
              {job.category}
            </span>
          </div>
        </div>

        {/* Qualification / Details */}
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
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#059669]" />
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
              className="flex items-center gap-1 text-sm text-[#059669] hover:text-[#047857] font-bold hover:underline transition-colors"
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
