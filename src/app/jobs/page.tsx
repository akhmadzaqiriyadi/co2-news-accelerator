// src/app/jobs/page.tsx
import JobListItem from '../../components/JobListItem';

// Data sementara untuk daftar pekerjaan.
const jobsData = [
  {
    logoUrl: '/images/nvidia.png',
    jobTitle: 'AI Research Engineer – Computer Vision',
    companyName: 'Nvidia Corporation',
    location: 'Onsite | New York - USA',
    salary: '$130,000 - $160,000 / year',
    date: 'October 2, 2025',
    href: '/jobs/1',
  },
  {
    logoUrl: '/images/nvidia.png',
    jobTitle: 'AI Research Engineer – Computer Vision',
    companyName: 'Nvidia Corporation',
    location: 'Onsite | New York - USA',
    salary: '$130,000 - $160,000 / year',
    date: 'October 2, 2025',
    href: '/jobs/2',
  },
  {
    logoUrl: '/images/nvidia.png',
    jobTitle: 'AI Research Engineer – Computer Vision',
    companyName: 'Nvidia Corporation',
    location: 'Onsite | New York - USA',
    salary: '$130,000 - $160,000 / year',
    date: 'October 2, 2025',
    href: '/jobs/3',
  },
  {
    logoUrl: '/images/nvidia.png',
    jobTitle: 'AI Research Engineer – Computer Vision',
    companyName: 'Nvidia Corporation',
    location: 'Onsite | New York - USA',
    salary: '$130,000 - $160,000 / year',
    date: 'October 2, 2025',
    href: '/jobs/4',
  },
  {
    logoUrl: '/images/nvidia.png',
    jobTitle: 'AI Research Engineer – Computer Vision',
    companyName: 'Nvidia Corporation',
    location: 'Onsite | New York - USA',
    salary: '$130,000 - $160,000 / year',
    date: 'October 2, 2025',
    href: '/jobs/5',
  },
];

export default function JobsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto py-12 sm:py-32 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-gray-900">
          Find Your Next Opportunity
        </h1>
        {/* Kontainer untuk daftar pekerjaan */}
        <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
          {jobsData.map((job, index) => (
            <JobListItem key={index} {...job} />
          ))}
        </div>
      </div>
    </div>
  );
}
