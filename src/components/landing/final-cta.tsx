import { VideoUploadZone } from '@/components/landing/video-upload-zone';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Clock,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';

export function FinalCta() {
  const trustSignals = [
    {
      icon: Clock,
      text: '30-second analysis',
    },
    {
      icon: Shield,
      text: '30-day guarantee',
    },
    {
      icon: Users,
      text: '2,847 creators trust us',
    },
    {
      icon: TrendingUp,
      text: '312% avg. improvement',
    },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          {/* Main CTA */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-black hover:bg-gray-900 text-white dark:bg-white dark:text-black dark:hover:bg-gray-100">
              <Zap className="mr-1 h-3 w-3" />
              Start Free Analysis
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              Stop Guessing. Start Knowing.
            </h2>

            <p className="text-lg text-muted-foreground mb-6">
              Upload your TikTok Shop video and discover exactly why it's not
              converting—in 30 seconds.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mb-8">
              {trustSignals.map((signal, index) => {
                const Icon = signal.icon;
                return (
                  <div key={index} className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-black dark:text-white" />
                    <span>{signal.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upload Zone */}
          <div className="mb-12">
            <VideoUploadZone />
          </div>

          {/* Alternative Options */}
          <div className="text-center space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="outline" size="lg" className="group">
                See Sample Analysis
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Book a Demo
              </Button>
            </div>

            <div className="text-xs text-muted-foreground">
              No credit card required • Free analysis includes hook score and
              basic insights
            </div>
          </div>

          {/* Bottom Social Proof */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <span>Trusted by creators at</span>
              </div>

              {/* Creator Avatars */}
              <div className="flex items-center justify-center -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white text-xs font-medium border-2 border-background">
                  SC
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-medium border-2 border-background">
                  MR
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-medium border-2 border-background">
                  ET
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-xs font-medium border-2 border-background">
                  JK
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-medium border-2 border-background">
                  AL
                </div>
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs border-2 border-background">
                  +2K
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                "Finally understand why some videos go viral and others don't.
                This is a game-changer for any serious TikTok Shop creator."
              </p>
            </div>
          </div>

          {/* Urgency/Scarcity */}
          <div className="mt-10 p-6 rounded-lg bg-black/10 dark:bg-white/10 border border-black/20 dark:border-white/20 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 bg-black dark:bg-white rounded-full animate-pulse" />
              <span className="text-sm font-medium text-black dark:text-white">
                Limited Time
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Free analysis normally $29. Upload your video now to claim your
              complimentary report before we return to paid-only access.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
