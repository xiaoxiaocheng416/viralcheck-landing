import { VideoUploadZone } from '@/components/landing/video-upload-zone';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-10 sm:py-16">
      {/* Background gradient glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] opacity-5">
          <div className="h-full w-full bg-gradient-radial from-primary/20 to-transparent" />
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center max-w-7xl mx-auto">
          {/* Left content area */}
          <div className="text-center lg:text-left">
            {/* Trust badge at top */}
            <div className="mb-4">
              <Badge
                variant="secondary"
                className="px-3 py-1 text-xs font-normal bg-[#F8FAFC] dark:bg-gray-800 border-[#E2E8F0] dark:border-gray-700"
              >
                🔥 2,847 TikTok Shop creators already using Viralcheck
              </Badge>
            </div>

            {/* Main heading with gradient */}
            <h1 className="text-4xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-5xl lg:text-6xl">
              Stop Guessing Why Your Videos Don't{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5A90DB] to-[#9BC0E8]">
                Convert
              </span>
            </h1>

            {/* Subheading */}
            <p className="mt-6 text-lg text-[#64748B] dark:text-gray-400 sm:text-xl max-w-2xl mx-auto lg:mx-0">
              Get frame-by-frame analysis that actually improves your TikTok
              Shop performance
            </p>

            {/* Feature badges */}
            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Badge
                variant="secondary"
                className="px-3 py-1.5 text-sm font-normal bg-[#F8FAFC] dark:bg-gray-800 border-[#E2E8F0] dark:border-gray-700"
              >
                ⚡ 30-second analysis
              </Badge>
              <Badge
                variant="secondary"
                className="px-3 py-1.5 text-sm font-normal bg-[#F8FAFC] dark:bg-gray-800 border-[#E2E8F0] dark:border-gray-700"
              >
                🎯 Professional insights
              </Badge>
              <Badge
                variant="secondary"
                className="px-3 py-1.5 text-sm font-normal bg-[#F8FAFC] dark:bg-gray-800 border-[#E2E8F0] dark:border-gray-700"
              >
                💰 50M+ GMV generated
              </Badge>
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="h-12 px-6 bg-[#5A90DB] hover:bg-[#4A80CB] text-white border-0 transition-colors duration-200"
              >
                Analyze Video Free
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-6 border-[#E2E8F0] dark:border-gray-700 text-[#5A90DB] dark:text-[#7FA8D8] hover:bg-[#F8FAFC] dark:hover:bg-gray-800"
              >
                See Sample Report
              </Button>
            </div>
          </div>

          {/* Right upload area - Features2 style card */}
          <div className="relative">
            <div className="border-border/50 relative rounded-3xl border p-3 min-h-[500px] flex">
              <div className="bg-gradient-to-b from-zinc-100 to-white dark:from-zinc-800 dark:to-zinc-900 rounded-2xl p-px flex-1 flex">
                <div className="bg-white dark:bg-zinc-900 rounded-[15px] shadow-lg flex-1 relative overflow-hidden">
                  {/* Background decorations layer */}
                  <div className="absolute inset-0">
                    {/* Logo watermark - extra large and centered */}
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <img
                        src="/logo2.png"
                        alt=""
                        className="w-full h-full max-w-[600px] max-h-[600px] object-contain opacity-[0.08]"
                        style={{ filter: 'grayscale(100%) brightness(0.9)' }}
                      />
                    </div>
                  </div>
                  {/* Content layer */}
                  <div className="relative z-10 flex items-center justify-center p-8 h-full">
                    <VideoUploadZone className="border-0 shadow-none w-full bg-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
