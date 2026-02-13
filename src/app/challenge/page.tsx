
import ChallengeSolver from './solver';
import { getCurrentBase } from '@/lib/base';

// Force dynamic rendering so base is fresh on every request
export const dynamic = 'force-dynamic';

export default function ChallengePage() {
  const base = getCurrentBase();
  
  return <ChallengeSolver base={base} />;
}
