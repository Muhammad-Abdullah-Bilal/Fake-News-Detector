"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, Image as ImageIcon, Video, UploadCloud, AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react"

export default function AnalyzePage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleAnalyze = (type: string) => {
    setIsAnalyzing(true)
    setResult(null)
    // Simulate API call
    setTimeout(() => {
      setIsAnalyzing(false)
      setResult({
        type,
        status: Math.random() > 0.5 ? "Fake" : "Real",
        confidence: Math.floor(Math.random() * 30) + 70, // 70-99%
        credibility: Math.floor(Math.random() * 50) + 50,
      })
    }, 2500)
  }

  const renderResult = () => {
    if (!result) return null

    const isFake = result.status === "Fake" || result.status === "Deepfake"
    
    return (
      <Card className="mt-8 border-primary/20 bg-primary/5 animate-in fade-in slide-in-from-bottom-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl flex items-center gap-2">
                Analysis Complete
                {isFake ? <AlertCircle className="text-red-500 h-5 w-5" /> : <CheckCircle2 className="text-green-500 h-5 w-5" />}
              </CardTitle>
              <CardDescription>Detailed report for the submitted content.</CardDescription>
            </div>
            <Badge variant={isFake ? "destructive" : "success"} className="text-lg py-1 px-4">
              {result.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">AI Confidence Score</span>
              <span className="text-sm font-medium">{result.confidence}%</span>
            </div>
            <Progress value={result.confidence} indicatorColor={isFake ? "bg-red-500" : "bg-green-500"} />
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Source Credibility</p>
              <p className="text-2xl font-bold">{result.credibility}/100</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Detection Engine</p>
              <p className="text-lg font-medium flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-primary" /> v4.2 NLP Models
              </p>
            </div>
          </div>
          
          <div className="bg-card p-4 rounded-md border text-sm">
            <p className="font-semibold mb-2">AI Explanation:</p>
            {isFake ? (
              <p className="text-muted-foreground">The content exhibits strong indicators of synthetic generation. Linguistic patterns match known LLM outputs, and factual cross-referencing failed to verify the core claims. Semantic analysis flags high emotional manipulation.</p>
            ) : (
              <p className="text-muted-foreground">No significant manipulation detected. The content aligns with credible sources, and the linguistic/visual structures appear naturally occurring without synthetic artifacts.</p>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">New Analysis</h2>
        <p className="text-muted-foreground">Submit news, images, or videos to our detection engine.</p>
      </div>

      <Tabs defaultValue="news" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8 h-12 bg-muted/50 p-1 rounded-lg">
          <TabsTrigger value="news" className="text-base rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <FileText className="w-4 h-4 mr-2" /> News Text
          </TabsTrigger>
          <TabsTrigger value="image" className="text-base rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <ImageIcon className="w-4 h-4 mr-2" /> Image
          </TabsTrigger>
          <TabsTrigger value="video" className="text-base rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Video className="w-4 h-4 mr-2" /> Video
          </TabsTrigger>
        </TabsList>

        <TabsContent value="news">
          <Card>
            <CardHeader>
              <CardTitle>Article Analysis</CardTitle>
              <CardDescription>Paste the content of the article or provide a URL to analyze.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Article URL (Optional)</label>
                <Input placeholder="https://example.com/news-article" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Article Content</label>
                <Textarea placeholder="Paste the full text of the article here..." className="min-h-[200px]" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleAnalyze('news')} disabled={isAnalyzing} className="w-full sm:w-auto">
                {isAnalyzing ? "Analyzing..." : "Analyze Content"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="image">
          <Card>
            <CardHeader>
              <CardTitle>Image Deepfake Detection</CardTitle>
              <CardDescription>Upload an image to check for AI generation or manipulation artifacts.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:bg-muted/50 transition-colors cursor-pointer group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-medium mb-1">Drag and drop your image here</h3>
                <p className="text-sm text-muted-foreground mb-4">or click to browse from your computer</p>
                <p className="text-xs text-muted-foreground">Supports JPG, PNG, WEBP (Max 10MB)</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleAnalyze('image')} disabled={isAnalyzing} className="w-full sm:w-auto">
                {isAnalyzing ? "Analyzing..." : "Analyze Image"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="video">
          <Card>
            <CardHeader>
              <CardTitle>Video Deepfake Detection</CardTitle>
              <CardDescription>Upload a video clip to scan for temporal inconsistencies and face-swapping.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:bg-muted/50 transition-colors cursor-pointer group">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-medium mb-1">Drag and drop your video here</h3>
                <p className="text-sm text-muted-foreground mb-4">or click to browse from your computer</p>
                <p className="text-xs text-muted-foreground">Supports MP4, WebM, MOV (Max 50MB)</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleAnalyze('video')} disabled={isAnalyzing} className="w-full sm:w-auto">
                {isAnalyzing ? "Analyzing..." : "Analyze Video"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Loading State Overlay / Indicator */}
      {isAnalyzing && (
        <div className="mt-8 p-8 border rounded-xl flex flex-col items-center justify-center space-y-4 bg-card shadow-sm animate-pulse">
           <div className="relative w-16 h-16">
             <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
             <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
           </div>
           <p className="text-lg font-medium">Running Deep Analysis...</p>
           <p className="text-sm text-muted-foreground">Cross-referencing databases and running neural networks.</p>
        </div>
      )}

      {/* Results Section */}
      {renderResult()}
    </div>
  )
}
