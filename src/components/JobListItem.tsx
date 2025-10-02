// src/components/JobListItem.tsx
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, CircleDollarSign, Clock } from 'lucide-react';

interface JobListItemProps {
  logoUrl: string;
  jobTitle: string;
  companyName: string;
  location: string;
  salary: string;
  date: string;
  href: string;
}

const JobListItem = ({
  logoUrl,
  jobTitle,
  companyName,
  location,
  salary,
  date,
  href,
}: JobListItemProps) => {
  return (
    <Link
      href={href}
      className="block bg-white p-8 transition-colors hover:bg-gray-50 m-2"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
        {/* Logo */}
        <div className="w-16 h-16 flex-shrink-0">
          <Image
            src={logoUrl}
            alt={`${companyName} logo`}
            width={56}
            height={56}
            className="rounded-md"
          />
        </div>

        {/* Detail Pekerjaan */}
        <div className="flex-grow">
          <h3 className="text-lg font-bold text-gray-900">{jobTitle}</h3>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-gray-600 text-sm">
            <div>
              <span className="bg-yellow-200 text-yellow-800 font-medium px-2.5 py-0.5 rounded">
                {companyName}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={16} className="text-gray-400" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CircleDollarSign size={16} className="text-gray-400" />
              <span>{salary}</span>
            </div>
          </div>
        </div>

        {/* Tanggal */}
        <div className="flex-shrink-0 text-sm text-gray-500 flex items-center gap-1.5 w-full sm:w-auto justify-end">
          <Clock size={16} className="text-gray-400" />
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
};

export default JobListItem;
