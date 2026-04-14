"use client";
import * as Progress from "@radix-ui/react-progress";

export default function StepProgress({ step, totalSteps, completeness }: { step: number; totalSteps: number; completeness: number }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>Step {step + 1} of {totalSteps}</span>
        <span>Resume Completeness: {completeness}%</span>
      </div>
      <Progress.Root
        value={completeness}
        className="h-2 w-full bg-gray-200 rounded-full overflow-hidden"
      >
        <Progress.Indicator
  className="h-full bg-accent transition-all duration-300"
  style={{ width: `${completeness}%` }}

        />
      </Progress.Root>
    </div>
  );
}