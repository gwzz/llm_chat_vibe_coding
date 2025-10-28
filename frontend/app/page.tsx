'use client';

import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { MessageCircle, Database, Settings, Sparkles } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

const features = [
  {
    title: "智能对话",
    description: "与大型语言模型进行实时对话，获得精准回答和创意灵感",
    icon: MessageCircle,
    href: "/chat",
    buttonVariant: "outline" as const,
    buttonText: "开始对话",
    gradientClass: "bg-gradient-to-br from-blue-500 to-purple-600",
    iconBgClass: "bg-blue-100",
    iconColorClass: "text-blue-600"
  },
  {
    title: "知识库管理",
    description: "创建和管理知识库，上传文档以增强模型的理解能力",
    icon: Database,
    href: "/knowledge-base",
    buttonVariant: "outline" as const,
    buttonText: "管理知识库",
    gradientClass: "bg-gradient-to-br from-emerald-500 to-teal-600",
    iconBgClass: "bg-emerald-100",
    iconColorClass: "text-emerald-600"
  },
  {
    title: "模型配置",
    description: "配置不同的大型语言模型连接，设置API密钥和参数",
    icon: Settings,
    href: "/llm-config",
    buttonVariant: "outline" as const,
    buttonText: "配置模型",
    gradientClass: "bg-gradient-to-br from-amber-500 to-orange-600",
    iconBgClass: "bg-amber-100",
    iconColorClass: "text-amber-600"
  }
];

  return (
    <div className="min-h-screen bg-subtle-gradient py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* 标题区域 */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center justify-center p-3 bg-tech-gradient rounded-full mb-6 shadow-lg hover-glow">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-tech-gradient bg-clip-text text-transparent mb-6">
            LLM Chat System
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            一个现代化的聊天界面，用于与大型语言模型交互，提升工作效率和创造力
          </p>
        </div>

        {/* 功能卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
return (
  <Card 
    key={feature.title}
    className={cn(
      "flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl border-0 relative",
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    )}
    style={{ transitionDelay: `${index * 100}ms` }}
  >
    {/* 渐变背景装饰 */}
    <div className={`absolute inset-0 opacity-10 ${feature.gradientClass}`}></div>
    <div className="relative z-20 h-full overflow-hidden rounded-[inherit]">
<CardHeader className="flex flex-col items-center text-center pb-4">
  <div className={`p-3 ${feature.iconBgClass} rounded-full mb-4`}>
    <Icon className={`h-8 w-8 ${feature.iconColorClass}`} />
  </div>
  <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
  <CardDescription className="mt-2 text-center">{feature.description}</CardDescription>
</CardHeader>
      <CardContent className="flex-grow flex flex-col justify-end pb-6">
        <Link href={feature.href} className="w-full">
          <Button 
            className="w-full group"
            variant={feature.buttonVariant}
          >
            <span className="relative inline-flex items-center">
              {feature.buttonText}
              <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </Button>
        </Link>
      </CardContent>
    </div>
  </Card>
);
          })}
        </div>

        {/* 底部CTA */}
        <div className={`mt-20 text-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center justify-center p-4 bg-accent rounded-full mb-6">
            <Sparkles className="h-6 w-6 text-accent-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">探索更多功能</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
            发现更多高级功能，定制您的AI助手体验
          </p>
          <Link href="/profile" className={buttonVariants({ size: 'lg' })}>
            <span className="relative inline-flex items-center">
              访问个人中心
              <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
