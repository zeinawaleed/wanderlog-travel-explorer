import Link from 'next/link';
import destinations from '../data/destinations';

export default function Home() {
  const featured = destinations.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[70vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Explore the World, One Story at a Time
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl mx-auto">
            Hand-picked destinations, travel tips, and inspiration for your next adventure.
          </p>
          <Link
            href="/destinations"
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-full font-medium inline-block"
          >
            Explore Destinations
          </Link>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Destinations</h2>
        <p className="text-gray-500 mb-10">A few places worth putting on your list.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((dest) => (
            <Link
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              className="group block rounded-xl overflow-hidden shadow hover:shadow-lg transition"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-5 bg-white">
                <h3 className="text-lg font-semibold text-gray-800">{dest.name}</h3>
                <p className="text-sm text-gray-500">{dest.country}</p>
                <p className="text-sm text-gray-600 mt-2">{dest.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}