// src/components/CompanyListItem.tsx
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Tag, Building } from 'lucide-react';

interface CompanyListItemProps {
  logoUrl: string;
  companyName: string;
  location: string;
  tags: string;
  stockInfo: string;
  description: string;
  profileUrl: string;
}

const CompanyListItem = ({
  logoUrl,
  companyName,
  location,
  tags,
  stockInfo,
  description,
  profileUrl,
}: CompanyListItemProps) => {
  return (
    <div className="p-6 flex flex-col sm:flex-row items-center gap-6 border-b border-gray-200 last:border-b-0 ">
      {/* Logo */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
        <Image
          src={logoUrl}
          alt={`${companyName} logo`}
          width={80}
          height={80}
        />
      </div>

      {/* Detail Perusahaan */}
      <div className="flex-grow">
        <h3 className="text-xl font-bold text-gray-900">{companyName}</h3>
        <div className="space-y-2 mt-2 text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-gray-400 flex-shrink-0" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag size={16} className="text-gray-400 flex-shrink-0" />
            <span>{tags}</span>
          </div>
          <div className="flex items-center gap-2">
            <Building size={16} className="text-gray-400 flex-shrink-0" />
            <span>{stockInfo}</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-4 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Tombol View Profile */}
      <div className="flex-shrink-0 mt-4 sm:mt-0 self-center">
        <Link
          href={profileUrl}
          className="bg-yellow-300 text-black font-semibold px-5 py-2.5 rounded-lg text-sm transition hover:bg-yellow-400 whitespace-nowrap"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default CompanyListItem;
