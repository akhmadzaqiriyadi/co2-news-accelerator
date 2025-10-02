// src/app/news/[slug]/page.tsx
import Image from 'next/image';
import { notFound } from 'next/navigation';

const newsData = [
  {
    slug: 'tech-winter-1',
    title: 'Tech Winter: How Startups Survive in a Cooling Investment Climate',
    imageUrl: '/images/news1.jpg',
    author: 'Jane Doe',
    date: 'October 2, 2025',
    content: `
      <p>The tech industry is facing what many are calling a "tech winter." Venture capital funding is slowing down, forcing startups to adapt or perish. This article explores the strategies that successful startups are employing to navigate these challenging times.</p>
      <h2>Embracing Lean Operations</h2>
      <p>One of the key strategies is a return to lean principles. This involves cutting non-essential costs, optimizing workflows, and focusing on core product value. Companies that can do more with less are better positioned to weather the storm.</p>
      <ul>
        <li>Focus on profitability over growth at all costs.</li>
        <li>Extend runway by managing burn rate effectively.</li>
        <li>Re-evaluate marketing spend and focus on organic channels.</li>
      </ul>
      <h2>Building a Resilient Culture</h2>
      <p>Beyond finances, a strong company culture is crucial. Keeping the team motivated, transparently communicating the company's situation, and fostering a sense of shared purpose can make a significant difference in productivity and morale.</p>
    `,
  },
  // Tambahkan artikel lain di sini jika perlu
];

// Fungsi untuk mendapatkan data artikel berdasarkan slug
async function getNewsArticle(slug: string) {
  return newsData.find((article) => article.slug === slug);
}

export default async function NewsDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  // Await params before accessing its properties
  const params = await props.params;
  const article = await getNewsArticle(params.slug);

  // Jika artikel tidak ditemukan, tampilkan halaman 404
  if (!article) {
    notFound();
  }

  return (
    <main className="bg-white pt-24 sm:pt-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Header Artikel */}
        <div className="text-center mb-8">
          <p className="text-gray-500 text-sm">
            By {article.author} on {article.date}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            {article.title}
          </h1>
        </div>

        {/* Gambar Utama */}
        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden my-8 shadow-lg">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Konten Artikel */}
        <article
          className="prose lg:prose-xl max-w-none mx-auto"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>
    </main>
  );
}
