// src/components/Navbar.tsx
'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const menuItems = [
  { name: 'News', href: '/', active: true },
  { name: 'Jobs', href: '/jobs', active: false },
  { name: 'Companies', href: '/companies', active: false },
  { name: 'Events', href: '/events', active: false },
  { name: 'About', href: '/about', active: false },
];

export default function Navbar() {
  const [activeIndex, setActiveIndex] = useState(
    menuItems.findIndex((item) => item.active)
  );

  return (
    // 1. Latar belakang navbar dibuat transparan
    // 2. Menggunakan flexbox untuk layout tiga kolom
    <nav className="flex items-center p-8 fixed top-0 left-0 right-0 bg-transparent z-50">
      {/* Kolom kiri untuk Logo */}
      <div className="flex-1">
        <Image src="/images/Logo.png" alt="Logo"  className='w-1/4' width={100} height={100} />
      </div>

      {/* Kolom tengah untuk Tabs, dipastikan berada di tengah */}
      <div className="flex justify-center">
        <div className="bg-yellow-300 rounded-full p-1 inline-flex shadow-lg">
          {menuItems.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setActiveIndex(index)}
              className={`py-2 px-3 sm:px-4 md:px-6 rounded-full text-xs sm:text-sm font-medium cursor-pointer transition-all whitespace-nowrap ${
                activeIndex === index
                  ? 'bg-black text-white shadow-sm'
                  : 'text-gray-700'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Kolom kanan (kosong) untuk menyeimbangkan logo dan menjaga tabs tetap di tengah */}
      <div className="flex-1"></div>
    </nav>
  );
}
