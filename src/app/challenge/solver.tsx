'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { POW_CONSTANTS } from '@/lib/constants';

async function sha256(message: string) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

interface Props {
  base: string;
}

export default function ChallengeSolver({ base }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState('Inicjalizacja...');
  const [attempts, setAttempts] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let active = true;
    
    const solve = async () => {
      setStatus('Obliczanie Proof-of-Work...');
      let x = 0;
      const batchSize = 1000;
      let lastLogTime = Date.now();
      
      while (active) {
        // Process a batch to avoid blocking UI
        for (let i = 0; i < batchSize; i++) {
          const candidate = x + i;
          const hash = await sha256(base + candidate); // Use dynamic base from prop
          
          // TIME-BASED UPDATE: Every ~50ms
          const now = Date.now();
          if (now - lastLogTime >= 50) {
             console.log(`[Klient Solver] Testowanie ${candidate} (BASE: ${base})... Hash: ${hash.substring(0, 15)}...`);
             
             // Update UI and yield to main thread to allow render
             setAttempts(candidate);
             await new Promise(r => setTimeout(r, 0));
             
             lastLogTime = now;
          }
          
          if (hash.startsWith('0'.repeat(POW_CONSTANTS.DIFFICULTY))) {
            if (!active) return;
            setStatus('Znaleziono rozwiązanie! Weryfikacja z serwerem...');
            
            try {
              const res = await fetch('/api/solve', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ x: candidate, base: base }) // Send the base we used
              });
              
              const data = await res.json();
              if (res.ok && data.success) {
                  router.push(`/protected?proof=${data.proof}`);
              } else {
                  setStatus('Weryfikacja nieudana. Base mogło wygasnąć. Odśwież stronę.');
                  // In a real scenario, we might reload page to get new base
              }
            } catch (e) {
              setStatus('Błąd sieci podczas weryfikacji.');
            }
            return;
          }
        }
        
        x += batchSize;
      }
    };

    solve();
    
    return () => { active = false; };
  }, [router, base]);

  // Prevent hydration mismatch by only rendering number formatting on client
  if (!mounted) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4 font-mono">
            <div className="text-gray-500">Ładowanie...</div>
        </div>
      );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4 font-mono">
      <div className="w-full max-w-md border border-gray-800 p-6">
        <h1 className="text-xl font-bold mb-4 border-b border-gray-800 pb-2">
          CHALLENGE (Dynamic)
        </h1>
        
        <div className="space-y-4 text-sm">
            <div className="flex justify-between">
                <span className="text-gray-500">BASE:</span>
                <span className="text-xs">{base}</span>
            </div>
            <div className="flex justify-between">
                <span className="text-gray-500">STATUS:</span>
                <span>{status}</span>
            </div>
            
            <div className="flex justify-between">
                <span className="text-gray-500">ATTEMPTS:</span>
                <span>{attempts}</span>
            </div>

            <div className="h-1 w-full bg-gray-900">
                <div 
                    className="h-full bg-white animate-pulse"
                    style={{ width: '100%' }}
                />
            </div>
        </div>
      </div>
    </div>
  );
}
