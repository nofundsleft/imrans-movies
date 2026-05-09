import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="font-bebas text-[8rem] leading-none text-[#2a2a2a] select-none">404</p>
      <h1 className="font-bebas text-3xl text-white tracking-wider">PAGE NOT FOUND</h1>
      <p className="text-gray-500 font-dm text-sm max-w-xs">
        The movie or show you&apos;re looking for doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/"
        className="bg-gold text-black font-bebas text-lg px-8 py-3 rounded-lg hover:bg-gold/80 transition-colors tracking-wider"
      >
        BACK TO HOME
      </Link>
    </div>
  );
}
