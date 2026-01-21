# Test URLs for Job Board

Test these URLs to verify the filtering functionality:

## Basic Search
- http://localhost:3000/?search=frontend
- http://localhost:3000/?search=developer

## Location Filter
- http://localhost:3000/?location=Nairobi
- http://localhost:3000/?location=Lagos

## Job Type Filter
- http://localhost:3000/?type=remote
- http://localhost:3000/?type=full-time
- http://localhost:3000/?type=part-time

## Salary Range
- http://localhost:3000/?minSalary=100000
- http://localhost:3000/?maxSalary=150000
- http://localhost:3000/?minSalary=80000&maxSalary=200000

## Sorting
- http://localhost:3000/?sort=salary-desc
- http://localhost:3000/?sort=salary-asc
- http://localhost:3000/?sort=newest

## Pagination
- http://localhost:3000/?page=2
- http://localhost:3000/?page=3

## Combined Filters (Example from Requirements)
- http://localhost:3000/?search=frontend&location=Nairobi&type=remote&minSalary=80000&maxSalary=200000&sort=salary-desc&page=2

## Complex Combinations
- http://localhost:3000/?search=developer&location=Lagos&type=full-time&sort=salary-desc
- http://localhost:3000/?search=engineer&minSalary=120000&sort=newest
- http://localhost:3000/?location=Cape%20Town&type=part-time&maxSalary=100000