import { useAtom } from 'jotai';
import {
  incrementAtom,
  decrementAtom,
  resetAtom
} from '../state/counter';

export default function CounterControls() {
  const [, increment] = useAtom(incrementAtom);
  const [, decrement] = useAtom(decrementAtom);
  const [, reset] = useAtom(resetAtom);

  return (
    <div>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>−</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
