// src/components/Footer.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-800 py-12 px-8 sm:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Bagian Atas Footer: Logo dan Links */}
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-8">
          {/* Logo */}
          <div className="md:w-1/3">
            {/* Ganti src dengan path logo footer Anda jika berbeda */}
            <Image
              src="/images/Logo.png"
              alt="Coding Collective Logo"
              width={220}
              height={50}
              className="h-auto"
            />
          </div>

          {/* Menu Links */}
          <div className="flex flex-grow justify-start md:justify-around gap-12 md:gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">News</h3>
              <ul className="space-y-3 text-gray-600">
                <li>
                  <Link href="/event" className="hover:text-black">
                    Event
                  </Link>
                </li>
                <li>
                  <Link href="/achievement" className="hover:text-black">
                    Achievement
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="hover:text-black">
                    Partners
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-black">
                    Products
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-3 text-gray-600">
                <li>
                  <Link href="/location" className="hover:text-black">
                    Our Location
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="hover:text-black">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Garis Pemisah */}
        <hr className="border-gray-300 my-8" />

        {/* Bagian Bawah Footer: Copyright, Kebijakan, dan Sosial Media */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-gray-500 order-3 md:order-1">
            © CODING COLLECTIVE 2025. All right reserved
          </p>
          <div className="flex gap-6 text-sm text-gray-600 order-2">
            <Link href="/terms" className="hover:text-black">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-black">
              Privacy
            </Link>
            <Link href="/cookies" className="hover:text-black">
              Cookies
            </Link>
          </div>
          <div className="flex gap-4 text-gray-500 order-1 md:order-3">
            <Link href="#" aria-label="Instagram" className="hover:text-black">
              <Instagram className="w-6 h-6" />
            </Link>
            <Link href="#" aria-label="LinkedIn" className="hover:text-black">
              <Linkedin className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
