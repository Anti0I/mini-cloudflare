import Link from 'next/link';
import { POW_CONSTANTS } from '@/lib/constants';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4 font-mono">
      <div className="max-w-xl text-center space-y-8">
        <h1 className="text-3xl font-bold border-b border-gray-700 pb-2">
          Mini-Cloudflare
        </h1>
        
        <div className="border border-gray-800 p-4 rounded text-left">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-gray-500">BASE:</div>
            <div>{POW_CONSTANTS.BASE}</div>
            <div className="text-gray-500">DIFFICULTY:</div>
            <div>{POW_CONSTANTS.DIFFICULTY}</div>
          </div>
        </div>

        <Link 
          href="/challenge"
          className="inline-block px-6 py-2 border border-white hover:bg-white hover:text-black transition-colors"
        >
          START
        </Link>
      </div>
    </main>
  );
}
