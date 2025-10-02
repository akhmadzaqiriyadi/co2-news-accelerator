// src/app/events/[slug]/page.tsx

// ... (imports and data should remain the same)
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

// --- Data Sementara ---
const eventsData = [
  {
    slug: 'co2-meetup-jakarta',
    title: 'CO2 Meetup: AI x Coding Future',
    location: 'Jakarta, Indonesia',
    date: 'December 5, 2025',
    imageUrl: '/images/event1.png',
    overview:
      'The CO2 Meetup: AI x Coding Future is a community-driven event designed to bring together developers, innovators, and technology enthusiasts. This meetup creates a space where participants can share their projects, exchange ideas, and collaborate on open-source initiatives that shape the future of artificial intelligence and software development.',
    whatToExpect: [
      'Project Showcases: Discover innovative projects from local and international developers working in AI and Coding.',
      'Hands-on Sessions: Explore new AI tools, frameworks, and coding practices through interactive demos and workshops.',
      'Community Networking: Connect with developers, mentors, and potential collaborators.',
      'Open Source Collaboration: Join live coding sessions and contribute to projects that aim to make AI more accessible.',
    ],
    whoShouldJoin: [
      'Developers curious about AI and its real-world applications.',
      'Students and early-career technologists looking to learn and build.',
      'Startup founders seeking insights and connections.',
      'Open-source contributors eager to make an impact.',
    ],
  },
  // Tambahkan data acara lain di sini
];

async function getEvent(slug: string) {
  return eventsData.find((event) => event.slug === slug);
}


// --- PERUBAHAN DI SINI ---
export default async function EventDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  // Await params before accessing its properties
  const params = await props.params;
  const event = await getEvent(params.slug);

  if (!event) {
    notFound();
  }

  return (
    <main className="bg-white pt-26">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] text-white">
        <Image
          src={event.imageUrl}
          alt={event.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-8 md:p-12">
          <div className="max-w-7xl mx-auto w-full">
            <h1 className="text-4xl md:text-6xl font-bold">{event.title}</h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-lg">
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={20} />
                <span>{event.date}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Konten Detail */}
      <div className="max-w-7xl mx-auto p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Kolom Kiri: Deskripsi */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-gray-600 leading-relaxed">{event.overview}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">What to Expect</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                {event.whatToExpect.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Who Should Join</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                {event.whoShouldJoin.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kolom Kanan: Tombol Registrasi */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 sticky top-28">
              <Link
                href="#"
                className="block w-full bg-yellow-400 text-black font-bold text-center py-3 rounded-lg text-lg hover:bg-yellow-500 transition"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
