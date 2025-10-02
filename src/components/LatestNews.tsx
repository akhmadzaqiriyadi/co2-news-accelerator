// src/components/LatestNews.tsx
import NewsCard from './NewsCard';

// Data sementara untuk artikel berita.
// Nanti bisa diganti dengan data dari API.
const newsData = [
  {
    imageUrl: '/images/news1.jpg',
    tag: 'Tech',
    title: 'Tech Winter: How Startups Survive in a Cooling Investment Climate',
    description:
      "Venture capital funding is slowing down, marking what many call a 'Tech Winter.'",
    href: '/news/tech-winter-1',
  },
  {
    imageUrl: '/images/news2.jpg',
    tag: 'Tech',
    title: 'The Rise of AI in Modern Development Stacks and Its Future',
    description:
      'Exploring how artificial intelligence is reshaping the tools we use to build software.',
    href: '/news/rise-of-ai',
  },
  {
    imageUrl: '/images/news3.jpg',
    tag: 'Community',
    title: 'Coding Collective Annual Hackathon: The Highlights',
    description:
      'A look back at the most innovative projects from our vibrant community hackathon.',
    href: '/news/hackathon-highlights',
  },
  {
    imageUrl: '/images/news1.jpg',
    tag: 'Hardware',
    title: 'Next-Gen Processors: What It Means for Developers',
    description:
      'Breaking down the performance gains and new capabilities of the latest hardware releases.',
    href: '/news/next-gen-processors',
  },
  {
    imageUrl: '/images/news2.jpg',
    tag: 'VR/AR',
    title: 'Building Immersive Worlds: An Introduction to VR Development',
    description:
      'Get started with the fundamental concepts and tools for creating virtual reality experiences.',
    href: '/news/intro-to-vr-dev',
  },
  {
    imageUrl: '/images/news3.jpg',
    tag: 'Robotics',
    title: 'How Open Source is Accelerating the Future of Robotics',
    description:
      'The collaborative nature of open source is pushing the boundaries of what robots can do.',
    href: '/news/open-source-robotics',
  },
];

const LatestNews = () => {
  return (
    <section className="bg-gray-100 py-16 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Latest News
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay ahead with updates on tech trends, coding breakthroughs, and
            stories from our community.
          </p>
        </div>

        {/* Grid untuk News Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((news, index) => (
            <NewsCard
              key={index}
              imageUrl={news.imageUrl}
              tag={news.tag}
              title={news.title}
              description={news.description}
              href={news.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
