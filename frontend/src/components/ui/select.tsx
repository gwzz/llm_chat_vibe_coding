import { cn } from '@/lib/utils';

// Select components - simple HTML implementation
export function Select({ 
  children, 
  value,
  onValueChange,
  className = '',
  ...props 
}: {
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  [key: string]: any;
}) {
  return (
    <select
      value={value}
      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onValueChange?.(e.target.value)}
      className={cn(
        'flex h-10 w-full rounded-lg border border-input bg-background px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 focus:border-brand/50 appearance-none bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5bGluZSBwb2ludHM9IjYgOSAxMiAxNSAxOCA5Ij48L3BvbHlsaW5lPjwvc3ZnPg==")] bg-no-repeat bg-[right_0.5rem_center]',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function SelectContent({ 
  children, 
  className = '',
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  // For the simple HTML implementation, we'll use options directly inside the select
  // This component won't be needed separately
  return <>{children}</>;
}

export function SelectItem({ 
  children, 
  value,
  className = '',
  ...props 
}: {
  children: React.ReactNode;
  value: string;
  className?: string;
  [key: string]: any;
}) {
  return (
    <option 
      value={value} 
      className={cn(className)} 
      {...props}
    >
      {children}
    </option>
  );
}

export function SelectGroup({ 
  children, 
  className = '',
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <optgroup 
      className={cn(className)} 
      {...props}
    >
      {children}
    </optgroup>
  );
}
