'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (href) => {
    const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
    return `hover:text-blue-600 transition ${
      isActive ? 'text-blue-600 font-semibold' : 'text-gray-600'
    }`;
  };

  return (
    <nav className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-gray-800">
          Wander<span className="text-blue-600">Log</span>
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className={linkClass('/')}>Home</Link>
          <Link href="/destinations" className={linkClass('/destinations')}>Destinations</Link>
          <Link href="/about" className={linkClass('/about')}>About</Link>
        </div>
      </div>
    </nav>
  );
}