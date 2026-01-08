"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"
import { useRouter } from "next/navigation"

export interface Student {
    id: string
    name: string
    email: string
    course: string
    progress: number
    status: "Completed" | "In Progress" | "Not Started"
    avatar?: string
    isOnline?: boolean
}

interface StudentCardProps {
    student: Student
}

export function StudentCard({ student }: StudentCardProps) {
    const router = useRouter()

    const handleMessageClick = () => {
        router.push(`/dashboard/messages?id=${student.id}&name=${encodeURIComponent(student.name)}`)
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Completed": return "text-green-700 bg-green-50 border-green-200"
            case "In Progress": return "text-blue-700 bg-blue-50 border-blue-200"
            default: return "text-slate-600 bg-slate-100 border-slate-200"
        }
    }

    // Chart color/class based on status/progress
    const progressClass = student.progress === 100 ? "bg-green-600" : "bg-gradient-to-r from-blue-600 to-purple-600"

    return (
        <Card className="flex flex-col p-5 hover:shadow-xl transition-all duration-300 border-slate-200 group relative overflow-hidden bg-white pt-6">

            {/* Gradient Top Border */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600" />

            {/* Action Buttons (Absolute) */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 z-20">
                <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                    onClick={handleMessageClick}
                >
                    <Mail className="h-4 w-4" />
                </Button>
            </div>

            {/* Profile Header */}
            <div className="flex flex-col items-center mb-4 z-10">
                <div className="relative">
                    <Avatar className="w-16 h-16 border-2 border-white shadow-md mb-3 ring-2 ring-blue-50">
                        <AvatarImage src={student.avatar} alt={student.name} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg">
                            {student.name.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                    {student.status === "In Progress" && (
                        <div className="absolute bottom-3 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                </div>

                <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 text-center">
                    {student.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium truncate max-w-[180px]">
                    {student.email}
                </p>
            </div>

            {/* Course & Progress */}
            <div className="w-full bg-slate-50/50 rounded-xl p-3 mb-4 border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Course</span>
                    <Badge variant="outline" className={`text-[10px] px-1.5 py-0 h-5 ${getStatusColor(student.status)}`}>
                        {student.status}
                    </Badge>
                </div>
                <div className="font-semibold text-slate-800 text-sm mb-3 line-clamp-1" title={student.course}>
                    {student.course}
                </div>

                {/* Progress Bar (Linear) */}
                <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-1000 ease-out ${progressClass}`}
                            style={{ width: `${student.progress}%` }}
                        />
                    </div>
                    <span className="text-xs font-bold text-slate-700">{student.progress}%</span>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-auto pt-2 w-full flex gap-2">
                <Button
                    className="w-full text-xs h-9 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg border-0"
                >
                    View Profile
                </Button>
            </div>
        </Card>
    )
}
