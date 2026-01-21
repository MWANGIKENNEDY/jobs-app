'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, MapPin } from 'lucide-react';
import { JobCard } from '@/components/job-card';
import { JobFiltersComponent } from '@/components/job-filters';
import { Pagination } from '@/components/pagination';
import { useUrlParams } from '@/hooks/use-url-params';
import { DUMMY_JOBS } from '@/data/jobs';
import { filterJobs, sortJobs, paginateJobs } from '@/lib/job-filters';

export function JobBoardContent() {
  const { getFiltersFromUrl, updateUrl } = useUrlParams();
  const filters = getFiltersFromUrl();

  const processedJobs = useMemo(() => {
    const filtered = filterJobs(DUMMY_JOBS, filters);
    const sorted = sortJobs(filtered, filters.sort);
    return paginateJobs(sorted, filters.page);
  }, [filters]);

  const handleFiltersChange = (newFilters: typeof filters) => {
    updateUrl(newFilters);
  };

  const handlePageChange = (page: number) => {
    updateUrl({ ...filters, page });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Briefcase className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{DUMMY_JOBS.length}</p>
              <p className="text-gray-600">Total Jobs</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(DUMMY_JOBS.map(job => job.company)).size}
              </p>
              <p className="text-gray-600">Companies</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <MapPin className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(DUMMY_JOBS.map(job => job.location)).size}
              </p>
              <p className="text-gray-600">Locations</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <JobFiltersComponent filters={filters} onFiltersChange={handleFiltersChange} />

      {/* Results */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {processedJobs.jobs.length} of {filterJobs(DUMMY_JOBS, filters).length} jobs
          {filters.search && (
            <span> for "<strong>{filters.search}</strong>"</span>
          )}
        </p>
      </div>

      {/* Job Grid */}
      {processedJobs.jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processedJobs.jobs.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results.</p>
        </motion.div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={processedJobs.currentPage}
        totalPages={processedJobs.totalPages}
        onPageChange={handlePageChange}
      />
    </main>
  );
}