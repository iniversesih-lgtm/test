'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Camera, Zap, Recycle, Repeat, Loader2 } from 'lucide-react';
import { analyzeItem, AnalyzeItemOutput } from '@/ai/flows/eco-snap';
import { Badge } from '@/components/ui/badge';

export default function EcoSnapPage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeItemOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error('Camera API is not supported in this browser.');
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Unsupported Browser',
          description: 'Your browser does not support the camera API.',
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }
    };
    getCameraPermission();

    return () => {
        const stream = videoRef.current?.srcObject as MediaStream;
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const handleSnap = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUri = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUri);
        setAnalysisResult(null);
      }
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setAnalysisResult(null);
  };

  const handleAnalyze = async () => {
    if (!capturedImage) return;
    setIsLoading(true);
    try {
      const result = await analyzeItem({ photoDataUri: capturedImage });
      setAnalysisResult(result);
    } catch (error) {
      console.error('Error analyzing image:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not analyze the image. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <h2 className="text-2xl font-bold font-headline">Eco Snap</h2>
      
      <Card>
        <CardContent className="p-4">
          <div className="aspect-video w-full rounded-md overflow-hidden bg-muted flex items-center justify-center">
            {hasCameraPermission === false ? (
                 <Alert variant="destructive" className="w-auto">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera access to use this feature.
                    </AlertDescription>
                </Alert>
            ) : capturedImage ? (
              <img src={capturedImage} alt="Captured item" className="w-full h-full object-contain" />
            ) : (
              <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>
        </CardContent>
      </Card>
        
      <div className="flex justify-center gap-4">
        {capturedImage ? (
            <>
                <Button variant="outline" onClick={handleRetake} disabled={isLoading}>
                    <Repeat className="mr-2" />
                    Retake
                </Button>
                <Button onClick={handleAnalyze} disabled={isLoading}>
                    {isLoading ? (
                        <Loader2 className="mr-2 animate-spin" />
                    ) : (
                        <Zap className="mr-2" />
                    )}
                    Analyze
                </Button>
            </>
        ) : (
            <Button onClick={handleSnap} disabled={hasCameraPermission !== true}>
                <Camera className="mr-2" />
                Snap
            </Button>
        )}
      </div>

      {isLoading && !analysisResult && (
        <Card className="p-8 flex flex-col items-center justify-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Analyzing your item...</p>
        </Card>
      )}

      {analysisResult && (
        <Card className="p-6 flex flex-col items-center text-center shadow-lg animate-in fade-in-50 zoom-in-95">
            <Recycle className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold">{analysisResult.itemName}</h3>
            <Badge variant={analysisResult.isBiodegradable ? "secondary" : "outline"} className="my-2">
                {analysisResult.isBiodegradable ? 'Biodegradable' : 'Non-Biodegradable'}
            </Badge>
            <p className="text-muted-foreground mt-2">{analysisResult.disposalInstructions}</p>
        </Card>
      )}
    </div>
  );
}
