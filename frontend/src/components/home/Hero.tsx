import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-20">
            <div className="inline-flex items-center justify-center p-3 bg-tech-gradient rounded-full mb-6 shadow-lg hover-glow mx-auto">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h1
              className="bg-tech-gradient bg-clip-text pb-5 font-nacelle text-4xl font-bold text-transparent md:text-5xl"
            >
              AI驱动的聊天系统
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-xl text-muted-foreground"
              >
                与大型语言模型进行实时对话，获得精准回答和创意灵感。提升工作效率和创造力的现代化平台。
              </p>
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                <div>
                  <Link href="/chat" className={buttonVariants({ size: 'lg' })}>
                    <span className="relative inline-flex items-center">
                      开始对话
                      <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </div>
                <div className="mt-4 sm:ml-4 sm:mt-0">
                  <Link href="/profile" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                    了解更多
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
