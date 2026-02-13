import { redirect } from 'next/navigation';
import Link from 'next/link';
import { validateProof } from '@/lib/pow';
import { POW_CONSTANTS } from '@/lib/constants';

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ProtectedPage({ searchParams }: Props) {
  const { proof } = await searchParams;

  const isValid = await validateProof(proof as string);

  if (!isValid) {
    redirect('/challenge');
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
  return (
    <div className="min-h-screen bg-black text-white p-8 font-mono">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-b border-gray-800 pb-4">
          <h1 className="text-2xl font-bold">
            PROTECTED RESOURCE
          </h1>
          <div className="text-xs text-green-500 mt-2">
            PROOF_VERIFIED: {proof}
          </div>
        </header>

        <main className="grid gap-8">
          <div className="border border-gray-800 p-4">
            <h2 className="text-lg font-bold mb-2 text-gray-300">DATA_BLOCK_A</h2>
            <p className="text-gray-500 text-sm">
              SHA256({POW_CONSTANTS.BASE} + {proof}) starts with {POW_CONSTANTS.DIFFICULTY} zeros.
              ACCESS GRANTED.
            </p>
          </div>
          
           <div className="text-center mt-8 space-x-4">
                <Link href="/" className="text-gray-500 hover:text-white underline text-sm">
                    [ EXIT ]
                </Link>
                <a href={`/api/hello?proof=${proof}`} className="text-blue-500 hover:text-white underline text-sm">
                    [ API: HELLO WORLD ]
                </a>
           </div>
        </main>
      </div>
    </div>
  );
    </div>
  );
}
