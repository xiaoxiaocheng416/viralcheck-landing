import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { CardMetrics } from './card-metrics';
import type { Testimonial } from './types';

export function TestimonialCard({
  name,
  handle,
  avatar,
  category,
  improvement,
  before,
  after,
  quote,
  bestVideoViews,
  verified,
}: Testimonial) {
  return (
    <Card className="h-full hover:shadow-md transition-shadow">
      <CardContent className="pt-6">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-[#5A90DB]/10 text-2xl">{avatar}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-sm">{name}</h4>
              {verified && <CheckCircle className="h-3 w-3 text-[#5A90DB]" />}
            </div>
            <p className="text-xs text-muted-foreground">{handle}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                {category}
              </Badge>
              <Badge variant="default" className="text-xs bg-[#5A90DB]/10 text-[#5A90DB] hover:bg-[#5A90DB]/20">
                +{improvement}%
              </Badge>
            </div>
          </div>
        </div>

        {/* Quote */}
        <blockquote className="text-sm text-muted-foreground mb-4">
          "{quote}"
        </blockquote>

        {/* Metrics */}
        <CardMetrics 
          before={before} 
          after={after} 
          bestVideoViews={bestVideoViews} 
        />
      </CardContent>
    </Card>
  );
}