import { Job, JobFilters } from '@/types/job';

export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  let filteredJobs = [...jobs];

  // Search filter
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredJobs = filteredJobs.filter(job =>
      job.title.toLowerCase().includes(searchTerm) ||
      job.company.toLowerCase().includes(searchTerm) ||
      job.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }

  // Location filter
  if (filters.location && filters.location !== 'All Locations') {
    filteredJobs = filteredJobs.filter(job => job.location === filters.location);
  }

  // Job type filter
  if (filters.type) {
    filteredJobs = filteredJobs.filter(job => job.type === filters.type);
  }

  // Salary range filter
  if (filters.minSalary !== undefined) {
    filteredJobs = filteredJobs.filter(job => job.salary.max >= filters.minSalary!);
  }
  if (filters.maxSalary !== undefined) {
    filteredJobs = filteredJobs.filter(job => job.salary.min <= filters.maxSalary!);
  }

  return filteredJobs;
}

export function sortJobs(jobs: Job[], sortBy: string = 'newest'): Job[] {
  const sortedJobs = [...jobs];

  switch (sortBy) {
    case 'newest':
      return sortedJobs.sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime());
    case 'salary-asc':
      return sortedJobs.sort((a, b) => a.salary.min - b.salary.min);
    case 'salary-desc':
      return sortedJobs.sort((a, b) => b.salary.max - a.salary.max);
    default:
      return sortedJobs;
  }
}

export function paginateJobs(jobs: Job[], page: number = 1, itemsPerPage: number = 6): {
  jobs: Job[];
  totalPages: number;
  currentPage: number;
} {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  return {
    jobs: jobs.slice(startIndex, endIndex),
    totalPages: Math.ceil(jobs.length / itemsPerPage),
    currentPage: page
  };
}