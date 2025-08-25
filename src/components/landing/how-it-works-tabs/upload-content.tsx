import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, Upload } from 'lucide-react';
import { stepsConfig } from './config';

export function UploadContent() {
  const step = stepsConfig[0]; // Step 1 data

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
        <p className="text-muted-foreground">{step.fullDescription}</p>
      </div>

      {/* Upload Interface Preview */}
      <Card className="p-8 border-2 border-dashed border-[#5A90DB]/30 bg-[#5A90DB]/5">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="p-4 rounded-full bg-[#5A90DB]/10">
            <Upload className="h-8 w-8 text-[#5A90DB]" />
          </div>
          <div>
            <h4 className="font-semibold text-lg">Drag & Drop Your Video Here</h4>
            <p className="text-sm text-muted-foreground mt-1">
              or click to browse from your computer
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>MP4, MOV, AVI</span>
            <span>•</span>
            <span>Max 500MB</span>
          </div>
          <Button variant="outline" className="mt-4">
            Or Paste TikTok Link
          </Button>
        </div>
      </Card>

      {/* Features List */}
      <div className="space-y-3">
        <h4 className="font-semibold text-sm text-muted-foreground">WHAT WE SUPPORT</h4>
        <div className="grid gap-2">
          {step.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-[#5A90DB]" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <Button size="lg" className="w-full bg-[#5A90DB] hover:bg-[#4A80CB]">
        Start Your Free Analysis
      </Button>
    </div>
  );
}