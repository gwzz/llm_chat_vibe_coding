'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LogOut, User, Home, MessageCircle, Database, Settings, Menu, X } from 'lucide-react';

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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  // 处理鼠标进入事件
  const handleMouseEnter = () => {
    setIsDropdownOpen(true);
  };

  // 处理鼠标离开事件
  const handleMouseLeave = () => {
    // 添加延迟以确保用户有时间移动到dropdown菜单上
    setTimeout(() => {
      setIsDropdownOpen(false);
    }, 150);
  };

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // 导航项数据
  const navItems = [
    { href: '/', label: '首页', icon: Home },
    { href: '/chat', label: '对话', icon: MessageCircle },
    { href: '/knowledge-base', label: '知识库管理', icon: Database },
    { href: '/llm-config', label: '大语言模型管理', icon: Settings },
  ];

  return (
    <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40 w-full">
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
                    'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive(item.href) 
                      ? 'bg-brand text-brand-foreground shadow-md' 
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-sm'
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
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
          
          {user ? (
            <div 
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center justify-center h-10 w-10 rounded-full text-white font-bold text-lg transition-all duration-300 transform hover:scale-110 hover:shadow-lg ${
                  isDropdownOpen ? 'ring-4 ring-offset-2 ring-white ring-opacity-50' : ''
                }`}
                style={{ 
                  backgroundColor: getUserAvatarColor(user.username),
                  boxShadow: isDropdownOpen ? '0 0 0 4px white, 0 0 0 8px rgba(99, 102, 241, 0.5)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                }}
              >
                {getUserInitials(user.username)}
              </button>
              
              {isDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 origin-top-right rounded-xl bg-gradient-to-br from-white to-gray-50 shadow-2xl ring-1 ring-black ring-opacity-10 z-50 overflow-hidden"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="px-4 py-4 bg-gradient-to-r from-brand/5 to-accent/5 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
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
                  </div>
                  
                  <div className="py-1">
                    <Link 
                      href="/profile" 
                      className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r from-brand/5 to-accent/5 transition-colors duration-200"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <User className="mr-3 h-4 w-4 text-brand" />
                      <span className="font-medium">个人信息</span>
                    </Link>
                  </div>
                  
                  <div className="border-t border-gray-100 mx-2"></div>
                  
                  <div className="py-1">
                    <button
                      onClick={() => {
                        logout();
                        setIsDropdownOpen(false);
                      }}
                      className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r from-red-50 to-orange-50 transition-colors duration-200"
                    >
                      <LogOut className="mr-3 h-4 w-4 text-red-500" />
                      <span className="font-medium">退出登录</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth/login" passHref>
              <Button variant="default">登录</Button>
            </Link>
          )}
        </div>
      </div>
      
      {/* 移动端导航菜单 */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link 
                  key={item.href}
                  href={item.href} 
                  className={cn(
                    'flex items-center px-3 py-3 rounded-lg text-base font-medium transition-all duration-200',
                    isActive(item.href) 
                      ? 'bg-brand text-brand-foreground shadow-md' 
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-sm'
                  )}
                  onClick={closeMobileMenu}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
