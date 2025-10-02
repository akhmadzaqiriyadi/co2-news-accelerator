// src/components/NewsCard.tsx
import Image from 'next/image';
import Link from 'next/link';

// Menentukan tipe props untuk komponen
interface NewsCardProps {
  imageUrl: string;
  tag: string;
  title: string;
  description: string;
  href: string;
}

const NewsCard = ({
  imageUrl,
  tag,
  title,
  description,
  href,
}: NewsCardProps) => {
  return (
    <Link
      href={href}
      className="block group bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Gambar dan Tag */}
      <div className="relative">
        <Image
          src={imageUrl}
          alt={title}
          width={400}
          height={250}
          className="w-full h-48 object-cover"
        />
        <span className="absolute top-3 right-3 bg-yellow-300 text-black text-xs font-semibold px-2.5 py-1 rounded-full">
          {tag}
        </span>
      </div>
      {/* Konten Teks */}
      <div className="p-5">
        <h3 className="text-lg font-bold mb-2 text-gray-800 group-hover:text-yellow-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </Link>
  );
};

export default NewsCard;
