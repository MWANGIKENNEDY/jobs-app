'use client';

import { Search, MapPin, Briefcase, DollarSign, SortAsc } from 'lucide-react';
import { JobFilters } from '@/types/job';
import { LOCATIONS } from '@/data/jobs';

interface JobFiltersProps {
  filters: JobFilters;
  onFiltersChange: (filters: JobFilters) => void;
}

export function JobFiltersComponent({ filters, onFiltersChange }: JobFiltersProps) {
  const handleInputChange = (key: keyof JobFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value, page: 1 });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Search */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Search className="w-4 h-4" />
            Search Jobs
          </label>
          <input
            type="text"
            placeholder="Job title, company, or skills..."
            value={filters.search || ''}
            onChange={(e) => handleInputChange('search', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location
          </label>
          <select
            value={filters.location || 'All Locations'}
            onChange={(e) => handleInputChange('location', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {LOCATIONS.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <SortAsc className="w-4 h-4" />
            Sort By
          </label>
          <select
            value={filters.sort || 'newest'}
            onChange={(e) => handleInputChange('sort', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="newest">Newest First</option>
            <option value="salary-desc">Highest Salary</option>
            <option value="salary-asc">Lowest Salary</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* Job Type */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            Job Type
          </label>
          <div className="flex gap-4">
            {['full-time', 'part-time', 'remote'].map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="jobType"
                  value={type}
                  checked={filters.type === type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 capitalize">
                  {type.replace('-', ' ')}
                </span>
              </label>
            ))}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="jobType"
                value=""
                checked={!filters.type}
                onChange={(e) => handleInputChange('type', '')}
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">All Types</span>
            </label>
          </div>
        </div>

        {/* Salary Range */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Salary Range
          </label>
          <div className="space-y-2">
            <div className="flex gap-2 items-center">
              <input
                type="range"
                min="30000"
                max="250000"
                step="5000"
                value={filters.minSalary || 30000}
                onChange={(e) => handleInputChange('minSalary', parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-sm text-gray-600 min-w-[80px]">
                ${(filters.minSalary || 30000).toLocaleString()}
              </span>
            </div>
            <div className="flex gap-2 items-center">
              <input
                type="range"
                min="30000"
                max="250000"
                step="5000"
                value={filters.maxSalary || 250000}
                onChange={(e) => handleInputChange('maxSalary', parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-sm text-gray-600 min-w-[80px]">
                ${(filters.maxSalary || 250000).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}