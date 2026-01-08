"use client"

import { ScheduleItem } from "../types"
import { format, isToday, isTomorrow, isPast, isFuture } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar as CalendarIcon, MoreHorizontal } from "lucide-react"

interface UpcomingScheduleListProps {
    schedules: ScheduleItem[]
}

export function UpcomingScheduleList({ schedules }: UpcomingScheduleListProps) {
    // Filter for upcoming events (today or future)
    const upcoming = schedules
        .filter(s => !isPast(new Date(s.date)) || isToday(new Date(s.date)))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 5) // Show next 5

    const getTypeColor = (type: string) => {
        switch (type) {
            case "class": return "bg-blue-100 text-blue-700"
            case "mentorship": return "bg-green-100 text-green-700"
            case "doubt": return "bg-yellow-100 text-yellow-700"
            case "personal": return "bg-purple-100 text-purple-700"
            default: return "bg-slate-100 text-slate-700"
        }
    }

    const getDateLabel = (date: Date) => {
        if (isToday(date)) return "Today"
        if (isTomorrow(date)) return "Tomorrow"
        return format(date, "MMM d, yyyy")
    }

    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 h-full">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-blue-600" />
                Upcoming Schedule
            </h3>

            <div className="space-y-4">
                {upcoming.length > 0 ? (
                    upcoming.map((item) => (
                        <div key={item.id} className="group flex gap-3 items-start p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                            <div className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg ${isToday(item.date) ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-500"}`}>
                                <span className="text-xs font-semibold uppercase">{format(item.date, "MMM")}</span>
                                <span className="text-lg font-bold">{format(item.date, "d")}</span>
                            </div>

                            <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-slate-900 text-sm truncate">{item.title}</h4>
                                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                    <Clock className="w-3 h-3" />
                                    <span>{item.startTime} - {item.endTime}</span>
                                </div>
                                <div className="mt-2 flex items-center gap-2">
                                    <Badge variant="secondary" className={`text-[10px] px-1.5 py-0 h-5 border-0 ${getTypeColor(item.type)}`}>
                                        {item.type}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-slate-500 text-sm">
                        No upcoming events.
                    </div>
                )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-50 text-center">
                <button className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors">
                    View Full Calendar
                </button>
            </div>
        </div>
    )
}
