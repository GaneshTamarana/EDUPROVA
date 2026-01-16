"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Mail, BookOpen, ChevronRight } from "lucide-react"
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

    return (
        <Card className="flex flex-col p-6 hover:shadow-lg transition-all duration-300 border-slate-100 rounded-[32px] bg-white group h-full">
            {/* Header: Avatar & Mail */}
            <div className="flex justify-between items-start mb-4">
                <div className="relative">
                    <Avatar className="w-16 h-16 border border-slate-100">
                        <AvatarImage src={student.avatar} alt={student.name} className="object-cover" />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-xl">
                            {student.name.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                    {/* Presence Indicator - Blue Dot */}
                    <div className="absolute bottom-1 right-1 w-4 h-4 bg-blue-500 border-[3px] border-white rounded-full"></div>
                </div>

                <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-slate-300 hover:text-blue-600 hover:bg-transparent rounded-full -mr-2 -mt-2"
                    onClick={handleMessageClick}
                >
                    <Mail className="h-5 w-5" />
                </Button>
            </div>

            {/* Name & Email */}
            <div className="mb-8">
                <h3 className="font-bold text-blue-600 text-lg leading-tight mb-1 group-hover:text-blue-700 transition-colors">
                    {student.name}
                </h3>
                <p className="text-xs text-slate-400 font-medium truncate">
                    {student.email}
                </p>
            </div>

            {/* Enrolled Course */}
            <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <BookOpen className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                        Enrolled Course
                    </p>
                    <p className="text-sm font-bold text-slate-900 truncate" title={student.course}>
                        {student.course}
                    </p>
                </div>
            </div>

            {/* Mastery Section */}
            <div className="mb-8 mt-auto">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mastery</span>
                    <span className="text-sm font-bold text-slate-900">{student.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${student.progress}%` }}
                    />
                </div>
            </div>

            {/* Footer Button */}
            <Button
                className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[10px] tracking-widest uppercase h-12 rounded-2xl shadow-none border-0 group-hover:bg-slate-100 transition-colors"
                onClick={() => router.push(`/dashboard/teacher/students/${student.id}`)}
            >
                View Student Profile
                <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
        </Card>
    )
}
