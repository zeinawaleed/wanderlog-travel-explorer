import Link from 'next/link';
import destinations from '../../../data/destinations';

export default function DestinationDetail({ params }) {
  const { slug } = params;
  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Destination not found</h1>
        <Link href="/destinations" className="text-blue-600 hover:underline">
          Back to all destinations
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero image */}
      <div
        className="h-[50vh] relative"
        style={{
          backgroundImage: `url('${destination.image}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-8">
          <h1 className="text-white text-4xl font-bold">{destination.name}</h1>
          <p className="text-gray-200">{destination.country}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/destinations" className="text-blue-600 text-sm hover:underline">
          ← Back to all destinations
        </Link>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-2">{destination.tagline}</h2>
        <p className="text-gray-600 leading-relaxed mb-8">{destination.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Highlights</h3>
            <ul className="space-y-2">
              {destination.highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Best Time to Visit</h3>
            <p className="text-gray-600 text-sm">{destination.bestTime}</p>
          </div>
        </div>
      </div>
    </div>
  );
}