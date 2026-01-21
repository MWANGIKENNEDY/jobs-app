# Job Board Application

A modern job board listing page built with Next.js, featuring URL-driven search and filters.

## Features

- **Search by job title**: Find jobs by title, company, or skills
- **Location filter**: Filter jobs by specific locations using a dropdown
- **Job type filter**: Filter by Full-time, Part-time, or Remote positions using radio buttons
- **Salary range filter**: Set minimum and maximum salary using dual sliders
- **Sort options**: Sort by newest, highest salary, or lowest salary
- **Pagination**: Navigate through job listings with page controls
- **URL Parameters**: All filters are reflected in the URL for easy sharing and bookmarking

## URL Parameters

The application supports the following URL parameters:

```
?search=frontend&location=nairobi&type=remote&minSalary=80000&maxSalary=200000&sort=salary-desc&page=2
```

- `search`: Job title, company, or skills search term
- `location`: Selected location filter
- `type`: Job type (full-time, part-time, remote)
- `minSalary`: Minimum salary filter
- `maxSalary`: Maximum salary filter
- `sort`: Sort order (newest, salary-asc, salary-desc)
- `page`: Current page number

## Tech Stack

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons

## Key Implementation Details

- **No useState for filters**: All filter state is managed through URL parameters
- **Client-side filtering**: All filtering and sorting happens on the client
- **Dummy data**: Uses predefined job data for demonstration
- **Responsive design**: Works on desktop and mobile devices
- **Smooth animations**: Page transitions and loading states with Framer Motion
- **Suspense boundaries**: Proper handling of `useSearchParams()` with React Suspense for SSR compatibility

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the job board.

## Project Structure

```
├── app/
│   ├── page.tsx          # Main job board page with Suspense boundary
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── job-card.tsx      # Individual job listing card
│   ├── job-filters.tsx   # Filter controls component
│   ├── job-board-content.tsx # Client component with URL params logic
│   └── pagination.tsx    # Pagination component
├── data/
│   └── jobs.ts          # Dummy job data and locations
├── hooks/
│   └── use-url-params.ts # URL parameter management hook
├── lib/
│   ├── utils.ts         # Utility functions
│   └── job-filters.ts   # Job filtering and sorting logic
└── types/
    └── job.ts           # TypeScript type definitions
```

## Features in Detail

### Search Functionality
- Searches across job titles, company names, and skill tags
- Real-time filtering as you type
- Case-insensitive matching

### Location Filter
- Dropdown selection with predefined locations
- Includes major African cities
- "All Locations" option to clear filter

### Job Type Filter
- Radio button selection for exclusive choices
- Options: Full-time, Part-time, Remote, All Types
- Clear visual indication of selected type

### Salary Range
- Dual slider for minimum and maximum salary
- Range: $30,000 - $250,000
- Real-time updates as you drag sliders

### Sorting Options
- Newest First (default)
- Highest Salary
- Lowest Salary

### Pagination
- 6 jobs per page
- Smart page number display with ellipsis
- Previous/Next navigation
- Direct page number clicking

## Build and Deployment

### Build Issues and Solutions

**Suspense Boundary for useSearchParams()**

The application uses `useSearchParams()` from Next.js navigation hooks, which requires proper handling for server-side rendering. The solution implemented:

1. **Separated client logic**: Created `JobBoardContent` component containing all `useSearchParams()` logic
2. **Added Suspense boundary**: Wrapped the client component in `React.Suspense` 
3. **Loading fallback**: Implemented skeleton UI for better user experience during hydration

This ensures compatibility with Next.js 16's SSR requirements while maintaining all URL parameter functionality.

```bash
npm run build  # Should complete successfully without SSR errors
```

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Tailwind CSS](https://tailwindcss.com/docs) - utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - animation library for React
- [TypeScript](https://www.typescriptlang.org/docs/) - typed JavaScript
