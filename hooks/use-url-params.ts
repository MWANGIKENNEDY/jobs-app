'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { JobFilters } from '@/types/job';

export function useUrlParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const getFiltersFromUrl = useCallback((): JobFilters => {
    return {
      search: searchParams.get('search') || undefined,
      location: searchParams.get('location') || undefined,
      type: searchParams.get('type') || undefined,
      minSalary: searchParams.get('minSalary') ? parseInt(searchParams.get('minSalary')!) : undefined,
      maxSalary: searchParams.get('maxSalary') ? parseInt(searchParams.get('maxSalary')!) : undefined,
      sort: (searchParams.get('sort') as JobFilters['sort']) || 'newest',
      page: searchParams.get('page') ? parseInt(searchParams.get('page')!) : 1,
    };
  }, [searchParams]);

  const updateUrl = useCallback((filters: JobFilters) => {
    const params = new URLSearchParams();

    if (filters.search) params.set('search', filters.search);
    if (filters.location && filters.location !== 'All Locations') params.set('location', filters.location);
    if (filters.type) params.set('type', filters.type);
    if (filters.minSalary !== undefined && filters.minSalary !== 30000) params.set('minSalary', filters.minSalary.toString());
    if (filters.maxSalary !== undefined && filters.maxSalary !== 250000) params.set('maxSalary', filters.maxSalary.toString());
    if (filters.sort && filters.sort !== 'newest') params.set('sort', filters.sort);
    if (filters.page && filters.page !== 1) params.set('page', filters.page.toString());

    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
    
    router.push(newUrl, { scroll: false });
  }, [router, pathname]);

  return {
    getFiltersFromUrl,
    updateUrl,
  };
}