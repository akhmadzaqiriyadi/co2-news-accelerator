// src/components/InternationalNews.tsx
import Image from 'next/image';
import Link from 'next/link';
import NewsCard from './NewsCard'; // Menggunakan kembali komponen yang sudah ada

// Data sementara untuk seksi ini
const featuredStory = {
  imageUrl: '/images/international-featured.png',
  title: 'EU AI Act Sets New Global Standard for Artificial Intelligence',
  description:
    'The European Union has passed the landmark AI Act, creating the world’s first comprehensive rules for artificial intelligence.',
  href: '/news/eu-ai-act',
};

const sideStories = [
  {
    imageUrl: '/images/international-side-1.png',
    tag: 'Tech',
    title: 'Tech Winter: How Startups Survive in a Cooling Investment Climate',
    description:
      "Venture capital funding is slowing down, marking what many call a 'Tech Winter.'",
    href: '/news/tech-winter-san-francisco',
  },
  {
    imageUrl: '/images/international-side-2.png',
    tag: 'Tech',
    title: 'The Future of Urban Tech in Smart Cities',
    description:
      'Exploring how technology is being integrated into city infrastructure to improve urban life.',
    href: '/news/urban-tech-future',
  },
];

const InternationalNews = () => {
  return (
    <section className="bg-gray-100 pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            International News
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover global stories on startups, AI, and tech regulations that
            shape the future of coding and innovation.
          </p>
        </div>

        {/* Layout Grid Utama */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Kolom Kiri: Berita Utama */}
          <div className="lg:col-span-2">
            <Link
              href={featuredStory.href}
              className="relative block w-full h-full min-h-[480px] rounded-lg overflow-hidden group text-white"
            >
              <Image
                src={featuredStory.imageUrl}
                alt={featuredStory.title}
                fill
                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
              {/* Lapisan Gradien untuk Keterbacaan Teks */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
              {/* Konten Teks */}
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
                  {featuredStory.title}
                </h3>
                <p className="text-base md:text-lg opacity-90">
                  {featuredStory.description}
                </p>
              </div>
            </Link>
          </div>

          {/* Kolom Kanan: Dua Berita Lainnya */}
          <div className="lg:col-span-1 bg-yellow-300 rounded-lg p-6 flex flex-col gap-6 justify-center">
            {sideStories.map((story, index) => (
              <NewsCard
                key={index}
                imageUrl={story.imageUrl}
                tag={story.tag}
                title={story.title}
                description={story.description}
                href={story.href}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternationalNews;
