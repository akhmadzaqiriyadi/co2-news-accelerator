// src/app/about/page.tsx
import Image from 'next/image';

export default function AboutPage() {
  return (
    // Padding atas untuk memberi ruang di bawah navbar yang fixed
    <main className="pt-20">
      {/* Kontainer utama menggunakan layout grid dengan 2 kolom di layar medium ke atas */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* 1. Kuadran Kiri Atas: Logo */}
        <div className="bg-white flex items-center justify-center p-12 lg:p-24 min-h-[50vh] md:min-h-[60vh]">
          <Image
            src="/images/Logo.png"
            alt="Coding Collective Logo"
            width={400}
            height={100}
            className="h-auto w-full max-w-xs sm:max-w-sm"
          />
        </div>

        {/* 2. Kuadran Kanan Atas: About */}
        <div className="bg-yellow-300 text-black p-12 lg:p-24 flex flex-col justify-center min-h-[50vh] md:min-h-[60vh]">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            About CO2 Accelerator
          </h1>
          <div className="space-y-4 text-base md:text-lg">
            <p>
              CO2 (Coding Collective) Accelerator is a global community-driven
              platform designed to empower developers, startups, and innovators.
            </p>
            <p>
              We connect coders with opportunities, resources, and networks that
              accelerate both personal growth and technological breakthroughs.
            </p>
            <p>
              From sharing the latest tech news, discovering jobs, exploring
              companies, to joining events, CO2 Accelerator is your hub for
              staying ahead in the world of coding and AI.
            </p>
          </div>
        </div>

        {/* 3. Kuadran Kiri Bawah: Mission */}
        <div className="bg-gray-800 text-white p-12 lg:p-24 flex flex-col justify-center min-h-[50vh] md:min-h-[60vh]">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Mission</h2>
          <div className="space-y-4 text-base md:text-lg text-gray-300">
            <p>
              To build a collaborative ecosystem where developers and tech
              enthusiasts can learn, create, and grow together.
            </p>
            <p>
              We connect people, ideas, and opportunities to accelerate
              innovation—making technology more open, inclusive, and impactful
              for everyone.
            </p>
          </div>
        </div>

        {/* 4. Kuadran Kanan Bawah: Beliefs */}
        <div className="bg-gray-100 text-gray-800 p-12 lg:p-24 flex flex-col justify-center min-h-[50vh] md:min-h-[60vh]">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            What We Believe
          </h2>
          <ul className="space-y-4 text-base md:text-lg list-disc list-inside">
            <li>Knowledge grows when shared.</li>
            <li>Opportunities should be accessible for everyone.</li>
            <li>Innovation thrives in collective communities.</li>
          </ul>
        </div>
      </div>

      {/* --- BAGIAN BARU: PETA LOKASI --- */}
      <section className="bg-white py-16 sm:py-20">
        {/* Judul tetap di dalam container agar rapi */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              Our Location
            </h2>
          </div>
        </div>

        {/* Kontainer peta dibuat full-width, keluar dari container judul */}
        <div className="w-full h-[500px] md:h-[600px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15810.903011793818!2d110.37165586344412!3d-7.818826116933244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a578b7969cbe3%3A0x333ed4b3e5f48909!2sPT%20Kode%20Kolektif%20Indonesia!5e0!3m2!1sen!2sid!4v1759428634927!5m2!1sen!2sid"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </main>
  );
}
