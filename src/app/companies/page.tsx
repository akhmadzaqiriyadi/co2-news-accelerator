// src/app/companies/page.tsx
import CompanyListItem from '../../components/CompanyListItem';

const companiesData = [
  {
    logoUrl: '/images/nvidia.png',
    companyName: 'NVIDIA Corporation',
    location: 'Santa Clara, California, USA',
    tags: 'Semiconductors, AI, Cloud Computing',
    stockInfo: 'Public Company (NASDAQ: NVDA) | Market Cap $1.9T',
    description:
      'NVIDIA is a leader in accelerated computing and AI, powering gaming, data centers, self-driving cars, and generative technologies.',
    profileUrl: '/companies/nvidia',
  },
  {
    logoUrl: '/images/nvidia.png',
    companyName: 'NVIDIA Corporation',
    location: 'Santa Clara, California, USA',
    tags: 'Semiconductors, AI, Cloud Computing',
    stockInfo: 'Public Company (NASDAQ: NVDA) | Market Cap $1.9T',
    description:
      'NVIDIA is a leader in accelerated computing and AI, powering gaming, data centers, self-driving cars, and generative technologies.',
    profileUrl: '/companies/nvidia',
  },
  {
    logoUrl: '/images/nvidia.png',
    companyName: 'NVIDIA Corporation',
    location: 'Santa Clara, California, USA',
    tags: 'Semiconductors, AI, Cloud Computing',
    stockInfo: 'Public Company (NASDAQ: NVDA) | Market Cap $1.9T',
    description:
      'NVIDIA is a leader in accelerated computing and AI, powering gaming, data centers, self-driving cars, and generative technologies.',
    profileUrl: '/companies/nvidia',
  },
];

export default function CompaniesPage() {
  return (
    // 1. Latar belakang utama halaman diubah menjadi abu-abu
    <div className="bg-gray-100 min-h-screen">
      {/* 2. Header kuning sekarang menjadi bagian terpisah dengan padding bawah yang lebih besar */}
      <div className="bg-yellow-300/60 pt-12 pb-28 sm:pt-24 sm:pb-32 mt-24">
        <div className="max-w-5xl mx-auto px-4 text-center text-black">
          <h1 className="text-4xl sm:text-5xl font-bold">Partner Companies</h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto">
            Meet innovative startups and global tech companies accelerating the
            future with CO2 Accelerator.
          </p>
        </div>
      </div>

      {/* 3. Konten daftar ditarik ke atas menggunakan margin negatif untuk menciptakan efek overlap */}
      <div className="max-w-5xl mx-auto px-4 -mt-20 sm:-mt-24 pb-12">
        <div className="bg-white rounded-lg shadow-xl">
          <div className="divide-y divide-gray-200">
            {companiesData.map((company, index) => (
              <CompanyListItem key={index} {...company} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
