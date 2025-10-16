import { cn } from '@/lib/utils';

// Card components
export function Card({ 
  className = '', 
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return (
    <div 
      className={cn(
        'rounded-xl border bg-card text-card-foreground shadow-card transition-all duration-300 hover:shadow-card-hover',
        className
      )} 
      {...props} 
    />
  );
}

export function CardHeader({ 
  className = '', 
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return (
    <div 
      className={cn('flex flex-col space-y-1.5 p-6', className)} 
      {...props} 
    />
  );
}

export function CardTitle({ 
  className = '', 
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return (
    <h3 
      className={cn(
        'text-2xl font-bold leading-none tracking-tight',
        className
      )} 
      {...props} 
    />
  );
}

export function CardDescription({ 
  className = '', 
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return (
    <p 
      className={cn('text-sm text-muted-foreground', className)} 
      {...props} 
    />
  );
}

export function CardContent({ 
  className = '', 
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}

export function CardFooter({ 
  className = '', 
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return (
    <div 
      className={cn('flex items-center p-6 pt-0', className)} 
      {...props} 
    />
  );
}
