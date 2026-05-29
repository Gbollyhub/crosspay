import { Step } from '@/hooks/useSend';

interface Props {
  currentStep: Step;
}

const ORDERED_STEPS = ['recipient', 'amount', 'confirm'] as const;
type OrderedStep = typeof ORDERED_STEPS[number];

function isOrderedStep(s: Step): s is OrderedStep {
  return ORDERED_STEPS.includes(s as OrderedStep);
}

export default function StepIndicator({ currentStep }: Props) {
  if (currentStep === 'success') return null;

  const currentIndex = isOrderedStep(currentStep) ? ORDERED_STEPS.indexOf(currentStep) : -1;

  return (
    <div className="flex items-center gap-2 mb-8">
      {ORDERED_STEPS.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={[
            'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors',
            currentStep === s ? 'bg-[#0067F5] text-white'
              : currentIndex > i
              ? 'bg-[#ECFDF5] text-[#16A34A]'
              : 'bg-[#E8EBF0] text-gray-400',
          ].join(' ')}>
            {i + 1}
          </div>
          {i < 2 && <div className="h-px flex-1 w-8 bg-[#E8EBF0]" />}
        </div>
      ))}
    </div>
  );
}
