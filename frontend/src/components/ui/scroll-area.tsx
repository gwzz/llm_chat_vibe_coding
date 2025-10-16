import { cn } from '@/lib/utils';

// ScrollArea component (simplified implementation)
export function ScrollArea({ 
  children, 
  className = '',
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <div 
      className={cn(
        "overflow-y-auto",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}

// Label component
export function Label({ 
  children, 
  className = '',
  htmlFor,
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  htmlFor?: string;
  [key: string]: any;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}