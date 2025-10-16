import { cn } from '@/lib/utils';

// Switch component (simplified implementation using a checkbox)
export function Switch({ 
  className = '',
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return (
    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 data-[state=checked]:bg-blue-500">
      <input
        type="checkbox"
        className={cn(
          "sr-only",
          className
        )}
        {...props}
      />
      <span className="inline-block h-4 w-4 translate-x-1 transform rounded-full bg-white transition data-[state=checked]:translate-x-6" />
    </div>
  );
}