'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CheckCircle, FileVideo, Loader2, Upload } from 'lucide-react';
import { useCallback, useState } from 'react';

type UploadStatus = 'idle' | 'uploading' | 'analyzing' | 'complete' | 'error';

interface VideoUploadZoneProps {
  className?: string;
  compact?: boolean;
}

export function VideoUploadZone({
  className,
  compact = false,
}: VideoUploadZoneProps) {
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      handleFiles(files);
    },
    []
  );

  const handleFiles = (files: File[]) => {
    if (files.length === 0) return;

    const file = files[0];

    // Validate file type
    const validTypes = ['video/mp4', 'video/quicktime', 'video/x-msvideo'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload MP4, MOV, or AVI format');
      setStatus('error');
      return;
    }

    // Validate file size (500MB)
    const maxSize = 500 * 1024 * 1024;
    if (file.size > maxSize) {
      setError('Video must be under 500MB');
      setStatus('error');
      return;
    }

    setFileName(file.name);
    setError('');
    simulateUpload();
  };

  const simulateUpload = () => {
    setStatus('uploading');
    setTimeout(() => {
      setStatus('analyzing');
      setTimeout(() => {
        setStatus('complete');
      }, 3000);
    }, 2000);
  };

  const resetUpload = () => {
    setStatus('idle');
    setFileName('');
    setError('');
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'uploading':
        return 'Uploading...';
      case 'analyzing':
        return 'Analyzing your video... (30 seconds)';
      case 'complete':
        return 'Analysis complete!';
      case 'error':
        return error;
      default:
        return compact ? (
          'Drop video here or click'
        ) : (
          <>
            Drop your TikTok Shop video here
            <br />
            or click to upload
          </>
        );
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'uploading':
      case 'analyzing':
        return (
          <Loader2 className="h-8 w-8 animate-spin text-black dark:text-white" />
        );
      case 'complete':
        return <CheckCircle className="h-8 w-8 text-green-500" />;
      case 'error':
        return <FileVideo className="h-8 w-8 text-red-500" />;
      default:
        return <Upload className="h-8 w-8 text-muted-foreground" />;
    }
  };

  const isProcessing = status === 'uploading' || status === 'analyzing';

  return (
    <Card
      className={cn(
        'relative overflow-hidden transition-all border-[#E2E8F0] dark:border-gray-700 bg-transparent',
        isDragging && 'bg-primary/5 border-primary',
        status === 'error' && 'border-red-500',
        className
      )}
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'flex flex-col items-center justify-center space-y-6 p-8 text-center transition-colors h-full min-h-[400px]',
          compact ? 'p-6 min-h-[300px]' : 'p-12'
        )}
      >
        <div className="space-y-3">
          <p
            className={cn(
              'font-medium',
              status === 'error' ? 'text-red-500' : 'text-foreground',
              compact ? 'text-sm' : 'text-lg'
            )}
          >
            {getStatusMessage()}
          </p>

          {fileName && status !== 'error' && (
            <p className="text-sm text-muted-foreground">{fileName}</p>
          )}

          {status === 'idle' && !compact && (
            <p className="text-sm text-muted-foreground">
              MP4, MOV, or AVI • Max 500MB
            </p>
          )}
        </div>

        <input
          type="file"
          accept="video/mp4,video/quicktime,video/x-msvideo"
          onChange={handleFileSelect}
          className="hidden"
          id="video-upload"
          disabled={isProcessing}
        />

        {status === 'idle' || status === 'error' ? (
          <label htmlFor="video-upload">
            <Button
              variant={status === 'error' ? 'outline' : 'default'}
              size={compact ? 'sm' : 'default'}
              className="cursor-pointer"
              asChild
            >
              <span>{status === 'error' ? 'Try Again' : 'Select Video'}</span>
            </Button>
          </label>
        ) : status === 'complete' ? (
          <div className="flex gap-2">
            <Button variant="default" size={compact ? 'sm' : 'default'}>
              View Your Report →
            </Button>
            <Button
              variant="outline"
              size={compact ? 'sm' : 'default'}
              onClick={resetUpload}
            >
              Upload Another
            </Button>
          </div>
        ) : null}

        {/* Bottom hint text */}
        {status === 'idle' && (
          <div className="mt-6">
            <p className="text-xs text-muted-foreground">
              No login required • 30-second results
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
