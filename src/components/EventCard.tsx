// src/components/EventCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Calendar } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';

// Mendefinisikan varian styling untuk kartu
const cardVariants = cva(
  'relative flex flex-col justify-end w-full rounded-2xl overflow-hidden group text-white transition-transform duration-300 ease-in-out hover:-translate-y-1.5',
  {
    variants: {
      size: {
        default: 'h-[320px] p-6',
        large: 'h-full min-h-[400px] md:row-span-2 p-8',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

// Menentukan tipe props, termasuk varian ukuran
interface EventCardProps extends VariantProps<typeof cardVariants> {
  imageUrl: string;
  title: string;
  location: string;
  date: string;
  description: string;
  href: string;
}

const EventCard = ({
  imageUrl,
  title,
  location,
  date,
  description,
  href,
  size,
}: EventCardProps) => {
  return (
    <Link href={href} className={cardVariants({ size })}>
      {/* Background Image */}
      <Image
        src={imageUrl}
        alt={title}
        fill
        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105 -z-10"
      />
      {/* Lapisan Gradien Gelap */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent -z-10"></div>

      {/* Konten Teks */}
      <div className="z-10">
        <h3 className="text-2xl font-bold mb-3">{title}</h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm opacity-90 mb-4">
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>{date}</span>
          </div>
        </div>
        <p className="text-sm leading-relaxed opacity-90">{description}</p>
      </div>
    </Link>
  );
};

export default EventCard;
