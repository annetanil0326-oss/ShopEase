import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  label?: string;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 20,
  onChange,
  label = 'Quantity',
}: QuantityStepperProps) {
  return (
    <div
      className="inline-flex items-center border border-neutral-300 rounded-md bg-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="w-10 h-10 inline-flex items-center justify-center text-neutral-700 hover:bg-canvas-100 disabled:text-neutral-300 disabled:hover:bg-transparent transition-colors rounded-l-md cursor-pointer disabled:cursor-not-allowed"
      >
        <Minus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        className="min-w-10 px-2 text-center text-sm font-medium text-neutral-900 tabular-nums select-none"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="w-10 h-10 inline-flex items-center justify-center text-neutral-700 hover:bg-canvas-100 disabled:text-neutral-300 disabled:hover:bg-transparent transition-colors rounded-r-md cursor-pointer disabled:cursor-not-allowed"
      >
        <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
