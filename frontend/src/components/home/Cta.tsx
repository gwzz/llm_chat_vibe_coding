import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';

export default function Cta() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-tech-gradient py-12 md:py-20 rounded-2xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="bg-white bg-clip-text pb-8 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              加入AI驱动的未来
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              体验我们强大的AI聊天系统，提升您的工作效率和创造力
            </p>
            <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
              <div>
                <Link href="/auth/register" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
                  <span className="relative inline-flex items-center">
                    立即注册
                    <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </div>
              <div className="mt-4 sm:ml-4 sm:mt-0">
                <Link href="/contact" className={buttonVariants({ variant: 'outline', size: 'lg', className: 'bg-white/10 text-white border-white/20 hover:bg-white/20' })}>
                  联系我们
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
