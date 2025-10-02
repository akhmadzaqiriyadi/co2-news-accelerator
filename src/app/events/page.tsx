// src/app/events/page.tsx
import EventCard from '../../components/EventCard';

// Data diatur ulang untuk mencocokkan layout gambar
const eventsData = [
  {
    size: 'large',
    imageUrl: '/images/event1.png',
    title: 'CO2 Meetup: AI x Coding Future',
    location: 'Jakarta, Indonesia',
    date: 'December 5, 2025',
    description:
      'A community gathering of developers and innovators to share projects, explore AI tools, and collaborate on open-source coding.',
    href: '/events/co2-meetup-jakarta',
  },
  {
    size: 'default',
    imageUrl: '/images/event2.png',
    title: 'Web Summit 2025',
    location: 'Lisbon, Portugal',
    date: 'November 6, 2025',
    description:
      "One of the world's largest tech events, bringing together 70,000+ attendees.",
    href: '/events/web-summit-2025',
  },
  {
    size: 'default',
    imageUrl: '/images/event3.png',
    title: 'Web Summit 2025',
    location: 'Lisbon, Portugal',
    date: 'November 6, 2025',
    description:
      'Discuss AI, startups, and the future of the internet with industry leaders.',
    href: '/events/web-summit-2025-2',
  },
  {
    size: 'default',
    imageUrl: '/images/event3.png',
    title: 'Web Summit 2025',
    location: 'Lisbon, Portugal',
    date: 'November 6, 2025',
    description:
      'Discuss AI, startups, and the future of the internet with industry leaders.',
    href: '/events/web-summit-2025-3',
  },
  {
    size: 'large',
    imageUrl: '/images/event1.png',
    title: 'CO2 Meetup: AI x Coding Future',
    location: 'Jakarta, Indonesia',
    date: 'December 5, 2025',
    description:
      'A community gathering of developers and innovators to share projects, explore AI tools, and collaborate on open-source coding.',
    href: '/events/co2-meetup-jakarta-2',
  },
  {
    size: 'default',
    imageUrl: '/images/event2.png',
    title: 'Web Summit 2025',
    location: 'Lisbon, Portugal',
    date: 'November 6, 2025',
    description:
      "One of the world's largest tech events, bringing together 70,000+ attendees.",
    href: '/events/web-summit-2025-4',
  },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-black">
            Upcoming Events
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Join our community at these upcoming tech events and meetups around
            the world.
          </p>
        </div>

        {/* --- PERUBAHAN UTAMA DI SINI --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-[320px] gap-8">
          {eventsData.map((event, index) => (
            <EventCard
              key={index}
              size={event.size as 'default' | 'large'}
              imageUrl={event.imageUrl}
              title={event.title}
              location={event.location}
              date={event.date}
              description={event.description}
              href={event.href}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
