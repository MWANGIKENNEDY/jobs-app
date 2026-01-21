export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'remote';
  salary: {
    min: number;
    max: number;
  };
  description: string;
  postedAt: Date;
  tags: string[];
}

export interface JobFilters {
  search?: string;
  location?: string;
  type?: string;
  minSalary?: number;
  maxSalary?: number;
  sort?: 'newest' | 'salary-asc' | 'salary-desc';
  page?: number;
}