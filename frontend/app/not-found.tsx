import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Frown } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-subtle-gradient p-4">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <Frown className="h-24 w-24 text-muted-foreground mx-auto" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-4">页面未找到</h2>
        <p className="text-lg text-muted-foreground mb-8">
          抱歉，您访问的页面不存在或已被移除。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="w-full sm:w-auto">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回首页
            </Button>
          </Link>
          <Link href="/chat">
            <Button variant="outline" className="w-full sm:w-auto">
              访问聊天页面
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}