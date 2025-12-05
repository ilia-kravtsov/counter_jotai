import { useAtom } from 'jotai';
import { stepAtom, setStepAtom } from '../state/counter';
import type { ChangeEvent } from 'react';

export default function StepInput() {
  const [step] = useAtom(stepAtom);
  const [, setStep] = useAtom(setStepAtom);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) setStep(value);
  };

  return (
    <input type="number" value={step} onChange={handleChange} />
  );
}
