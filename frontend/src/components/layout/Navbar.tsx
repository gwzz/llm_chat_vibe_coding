'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LogOut, User, Home, MessageCircle, Database, Settings, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import React, { useState } from 'react';

// 生成用户名首字母的背景颜色
const getUserAvatarColor = (username: string) => {
  if (!username) return 'bg-brand';
  
  // 根据用户名生成哈希值
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // 生成HSL颜色值
  const hue = Math.abs(hash % 360);
  return `hsl(${hue}, 70%, 45%)`;
};

// 获取用户名首字母
const getUserInitials = (username: string) => {
  if (!username) return '?';
  return username.charAt(0).toUpperCase();
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 检查当前路径是否激活
  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(path);
  };

  // 关闭移动端菜单
  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  // 导航项数据
  const navItems = [
    { href: '/', label: '首页', icon: Home },
    { href: '/chat', label: '对话', icon: MessageCircle, variant: 'subtle' as const },
    { href: '/knowledge-base', label: '知识库管理', icon: Database, variant: 'subtle' as const },
    { href: '/llm-config', label: '大语言模型管理', icon: Settings, variant: 'subtle' as const },
  ];

  return (
    <header className="border-b border-border/40 bg-tech-gradient glass-effect sticky top-0 z-40 w-full shadow-md">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">LLM Chat</span>
          </Link>
          
          {/* 桌面端导航 */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link 
                  key={item.href}
                  href={item.href} 
                  className={cn(
                    'flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105',
                    isActive(item.href) 
                      ? 'bg-brand text-brand-foreground shadow-lg hover:shadow-xl' 
                      : item.variant 
                        ? buttonVariants({ variant: item.variant, className: 'bg-white/20 backdrop-blur-sm border-0 hover:shadow-md' })
                        : 'text-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-md bg-white/20 backdrop-blur-sm'
                  )}
                  onClick={closeMobileMenu}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* 移动端菜单按钮 */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="flex items-center justify-center h-10 w-10 rounded-full text-white font-bold text-lg transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:ring-2 hover:ring-white/50"
                  style={{ 
                    backgroundColor: getUserAvatarColor(user.username),
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                  }}
                >
                  {getUserInitials(user.username)}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-border/40" align="end">
                <DropdownMenuLabel className="font-normal py-3">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-bold leading-none text-gray-900">{user.username}</p>
                    <p className="text-xs leading-none text-gray-600 mt-1">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/40" />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer py-2 font-medium text-gray-700 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors">
                    <User className="mr-2 h-4 w-4" />
                    <span>个人信息</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border/40" />
                <DropdownMenuItem onClick={logout} className="cursor-pointer py-2 font-medium text-gray-700 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>退出登录</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/auth/login" className={buttonVariants({ variant: 'default' })}>
              登录
            </Link>
          )}
        </div>
      </div>
      
      {/* 移动端导航菜单 */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-tech-gradient glass-effect">
          <div className="container px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link 
                  key={item.href}
                  href={item.href} 
                  className={cn(
                    'flex items-center px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 transform hover:scale-105',
                    isActive(item.href) 
                      ? 'bg-brand text-brand-foreground shadow-lg hover:shadow-xl' 
                      : item.variant 
                        ? buttonVariants({ variant: item.variant, className: 'bg-white/20 backdrop-blur-sm border-0 hover:shadow-md text-base' })
                        : 'text-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-md bg-white/20 backdrop-blur-sm'
                  )}
                  onClick={closeMobileMenu}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Link>
              );
            })}
            
            {user ? (
              <div className="pt-4 border-t border-border/40">
                <div className="flex items-center space-x-3 px-3 py-2">
                  <div 
                    className="flex items-center justify-center h-10 w-10 rounded-full text-white font-bold text-lg"
                    style={{ backgroundColor: getUserAvatarColor(user.username) }}
                  >
                    {getUserInitials(user.username)}
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold leading-none text-gray-900">{user.username}</p>
                    <p className="text-xs leading-none text-gray-600 mt-1">
                      {user.email}
                    </p>
                  </div>
                </div>
                
                <div className="pt-2 space-y-1">
                  <Link 
                    href="/profile" 
                    className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                    onClick={closeMobileMenu}
                  >
                    <User className="mr-3 h-4 w-4" />
                    <span>个人信息</span>
                  </Link>
                  
                  <button
                    onClick={() => {
                      logout();
                      closeMobileMenu();
                    }}
                    className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
                  >
                    <LogOut className="mr-3 h-4 w-4" />
                    <span>退出登录</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-4 border-t border-border/40">
                <Link 
                  href="/auth/login" 
                  className={buttonVariants({ variant: 'default', className: 'w-full' })}
                  onClick={closeMobileMenu}
                >
                  登录
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
