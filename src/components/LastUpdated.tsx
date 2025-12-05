import { useAtom } from 'jotai';
import { lastUpdatedAtom } from '../state/counter';

export default function LastUpdated() {
  const [lastUpdated] = useAtom(lastUpdatedAtom);

  return (
    <div>
      Last updated by: {lastUpdated ?? '-'}
    </div>
  );
}
