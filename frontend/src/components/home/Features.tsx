import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Database, Settings } from 'lucide-react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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

export default function Features() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-indigo-200/50">
              <span className="inline-flex bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                核心功能
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              为现代团队构建的强大功能
            </h2>
            <p className="text-lg text-indigo-200/65">
              我们的平台提供了一系列强大的功能，帮助您更高效地与AI协作，提升工作效率。
            </p>
          </div>
          
          {/* Items */}
          <div className="mx-auto grid max-w-sm gap-8 sm:max-w-none sm:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
return (
  <Card 
    key={feature.title}
    className="flex flex-col overflow-hidden rounded-2xl bg-card transition-all duration-300 hover:shadow-xl border-0 relative"
  >
    {/* 渐变背景装饰 */}
    <div className={`absolute inset-0 opacity-10 ${feature.gradientClass}`}></div>
    <div className="relative z-20 h-full overflow-hidden rounded-[inherit]">
      <CardHeader className="flex flex-col items-center text-center pb-4">
        <div className={`p-3 ${feature.iconBgClass} rounded-full mb-4`}>
          <Icon className={`h-8 w-8 ${feature.iconColorClass}`} />
        </div>
        <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
        <CardDescription className="mt-2 text-center">
          {feature.description}
        </CardDescription>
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
        </div>
      </div>
    </section>
  );
}
