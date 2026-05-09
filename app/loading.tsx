export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cinema-bg">
      <div className="flex flex-col items-center gap-5">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-4 border-cinema-border" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-gold animate-spin" />
        </div>
        <span className="font-bebas text-2xl tracking-[0.4em] text-gray-500">LOADING</span>
      </div>
    </div>
  );
}
