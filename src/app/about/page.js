'use client';
import { useState } from 'react';

export default function AboutPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend for this project — just simulate a submission
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">About WanderLog</h1>
      <p className="text-gray-600 leading-relaxed mb-10 max-w-2xl">
        WanderLog is a hand-picked collection of destinations for travelers who'd rather
        chase real experiences than crowded checklists. Every place featured here is chosen
        for what makes it genuinely worth the trip — the light in a specific season, a dish
        you can't get anywhere else, a view that's hard to describe until you've seen it.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Get in Touch</h2>
          <p className="text-gray-500 text-sm mb-6">
            Have a destination suggestion or feedback? Send a message below.
          </p>

          {sent ? (
            <div className="bg-green-50 text-green-700 rounded-lg p-4 text-sm">
              Thanks for reaching out — message received!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                placeholder="Your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="bg-gray-50 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Facts</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>📍 6 destinations across 6 countries</li>
            <li>✈️ Continuously updated with new places</li>
            <li>🌍 Built with Next.js and Tailwind CSS</li>
          </ul>
        </div>
      </div>
    </div>
  );
}