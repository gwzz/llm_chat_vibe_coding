import { cn } from '@/lib/utils';
import { useState, useRef, useEffect } from 'react';

// DropdownMenu组件
export function DropdownMenu({ 
  children,
  className = '',
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <div className={cn('relative', className)} {...props}>
      {children}
    </div>
  );
}

// DropdownMenuTrigger组件
export function DropdownMenuTrigger({ 
  children,
  className = '',
  asChild,
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  asChild?: boolean;
  [key: string]: any;
}) {
  return (
    <div className={cn('cursor-pointer', className)} {...props}>
      {children}
    </div>
  );
}

// DropdownMenuContent组件
export function DropdownMenuContent({ 
  children,
  className = '',
  align = 'center',
  forceMount,
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  align?: 'start' | 'center' | 'end';
  forceMount?: boolean;
  [key: string]: any;
}) {
  // 获取对齐类
  const alignmentClasses = {
    start: 'left-0',
    center: 'left-1/2 transform -translate-x-1/2',
    end: 'right-0'
  };

  return (
    <div 
      className={cn(
        'absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in slide-in-from-top-1',
        alignmentClasses[align],
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}

// DropdownMenuItem组件
export function DropdownMenuItem({ 
  children,
  className = '',
  onClick,
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  [key: string]: any;
}) {
  return (
    <div
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}

// DropdownMenuLabel组件
export function DropdownMenuLabel({ 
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
        'px-2 py-1.5 text-sm font-semibold',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// DropdownMenuSeparator组件
export function DropdownMenuSeparator({ 
  className = '',
  ...props 
}: {
  className?: string;
  [key: string]: any;
}) {
  return (
    <div
      className={cn(
        '-mx-1 my-1 h-px bg-muted',
        className
      )}
      {...props}
    />
  );
}

// 使用Hook实现下拉菜单的显示/隐藏逻辑
export function useDropdownMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const toggleOpen = () => setIsOpen(!isOpen);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return {
    isOpen,
    toggleOpen,
    open,
    close,
    dropdownRef
  };
}
