'use client';
import { useState } from 'react';
import Link from 'next/link';
import destinations from '../../data/destinations';

export default function DestinationsPage() {
  const [search, setSearch] = useState('');

  const filtered = destinations.filter(
    (dest) =>
      dest.name.toLowerCase().includes(search.toLowerCase()) ||
      dest.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">All Destinations</h1>
      <p className="text-gray-500 mb-8">Browse every place on the list.</p>

      <input
        type="text"
        placeholder="Search by destination or country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-96 border border-gray-300 rounded-lg p-3 mb-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {filtered.length === 0 && (
        <p className="text-gray-500">No destinations match your search.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((dest) => (
          <Link
            key={dest.slug}
            href={`/destinations/${dest.slug}`}
            className="group block rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <div className="h-48 overflow-hidden">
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
    </div>
  );
}