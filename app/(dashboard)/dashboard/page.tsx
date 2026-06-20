"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, FileText, Image as ImageIcon, Video, AlertTriangle, CheckCircle2 } from "lucide-react"

const stats = [
  { title: "Total Analyses", value: "1,248", description: "+12% from last month", icon: Activity, color: "text-blue-500" },
  { title: "Fake News Detected", value: "342", description: "27% of total news analyzed", icon: FileText, color: "text-red-500" },
  { title: "Deepfakes Found", value: "89", description: "Image & Video combined", icon: ImageIcon, color: "text-purple-500" },
  { title: "Clean Content", value: "817", description: "Verified authentic content", icon: CheckCircle2, color: "text-green-500" },
]

const recentActivity = [
  { id: 1, type: "News", source: "twitter.com/...", result: "Fake", score: 92, time: "2 mins ago" },
  { id: 2, type: "Image", source: "upload/image_44.jpg", result: "Real", score: 98, time: "15 mins ago" },
  { id: 3, type: "Video", source: "youtube.com/...", result: "Deepfake", score: 87, time: "1 hour ago" },
  { id: 4, type: "News", source: "news-article.com/...", result: "Real", score: 85, time: "3 hours ago" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground">Welcome back! Here's a summary of your recent analysis activity.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Activity Overview</CardTitle>
            <CardDescription>Analysis volume over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2 flex justify-center items-center h-[300px] text-muted-foreground">
            {/* Placeholder for a chart, using glassmorphism for aesthetics */}
            <div className="w-full h-full rounded-lg bg-gradient-to-t from-primary/10 to-transparent border border-primary/20 flex items-end px-4 gap-2 pb-4">
               {[40, 60, 30, 80, 50, 90, 70].map((height, idx) => (
                 <div key={idx} className="flex-1 bg-primary/40 rounded-t-sm hover:bg-primary/60 transition-colors" style={{ height: `${height}%` }} />
               ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Scans</CardTitle>
            <CardDescription>Latest files and URLs analyzed.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center">
                  <div className={`p-2 rounded-full mr-4 ${
                    activity.result === 'Fake' || activity.result === 'Deepfake' 
                      ? 'bg-red-500/10 text-red-500' 
                      : 'bg-green-500/10 text-green-500'
                  }`}>
                    {activity.result === 'Fake' || activity.result === 'Deepfake' ? (
                      <AlertTriangle className="h-4 w-4" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                  </div>
                  <div className="space-y-1 flex-1">
                    <p className="text-sm font-medium leading-none">{activity.type} Analysis</p>
                    <p className="text-sm text-muted-foreground line-clamp-1">{activity.source}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{activity.result}</div>
                    <div className="text-xs text-muted-foreground">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
