import { useAtom } from 'jotai';
import { countAtom } from '../state/counter';

export default function CounterDisplay() {
  const [count] = useAtom(countAtom);

  return <div>{count}</div>;
}
