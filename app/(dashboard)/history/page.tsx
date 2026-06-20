"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Download } from "lucide-react"

const historyData = [
  { id: "ANL-9821", date: "2023-10-24", type: "News", source: "Global Times Article", result: "Fake", confidence: 94, status: "Completed" },
  { id: "ANL-9820", date: "2023-10-23", type: "Video", source: "Politician Speech Clip", result: "Deepfake", confidence: 88, status: "Completed" },
  { id: "ANL-9819", date: "2023-10-22", type: "Image", source: "Protest Photo.jpg", result: "Real", confidence: 97, status: "Completed" },
  { id: "ANL-9818", date: "2023-10-21", type: "News", source: "Economy Update", result: "Real", confidence: 82, status: "Completed" },
  { id: "ANL-9817", date: "2023-10-20", type: "Video", source: "Celebrity Interview", result: "Real", confidence: 91, status: "Completed" },
  { id: "ANL-9816", date: "2023-10-19", type: "Image", source: "Award Ceremony.png", result: "Deepfake", confidence: 95, status: "Completed" },
]

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredData = historyData.filter(item => 
    item.source.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analysis History</h2>
          <p className="text-muted-foreground">View and manage your past detection scans.</p>
        </div>
        <Button variant="outline" className="gap-2 self-start sm:self-auto">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader className="border-b bg-muted/20 pb-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by ID or source..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="secondary" className="w-full sm:w-auto gap-2">
              <Filter className="h-4 w-4" /> Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                <tr>
                  <th className="px-6 py-4 font-medium">Scan ID</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Source / File</th>
                  <th className="px-6 py-4 font-medium">Result</th>
                  <th className="px-6 py-4 font-medium text-right">Confidence</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredData.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">{row.id}</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.date}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold">
                        {row.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">{row.source}</td>
                    <td className="px-6 py-4">
                      <Badge variant={row.result === 'Fake' || row.result === 'Deepfake' ? 'destructive' : 'success'}>
                        {row.result}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right font-medium">{row.confidence}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredData.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No results found for "{searchTerm}"
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
