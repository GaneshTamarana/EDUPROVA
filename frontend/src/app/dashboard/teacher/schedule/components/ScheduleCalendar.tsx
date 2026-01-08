"use client"

import { useState } from "react"
import { ScheduleItem } from "../types"
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths,
    isToday
} from "date-fns"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface ScheduleCalendarProps {
    schedules: ScheduleItem[]
    onDateClick: (date: Date) => void
    onEventClick: (event: ScheduleItem) => void
    currentDate: Date
    onMonthChange: (date: Date) => void
}

export function ScheduleCalendar({
    schedules,
    onDateClick,
    onEventClick,
    currentDate,
    onMonthChange
}: ScheduleCalendarProps) {
    const monthStart = startOfMonth(currentDate)
    const monthEnd = endOfMonth(monthStart)
    const startDate = startOfWeek(monthStart)
    const endDate = endOfWeek(monthEnd)

    const calendarDays = eachDayOfInterval({
        start: startDate,
        end: endDate,
    })

    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

    const getTypeColor = (type: string) => {
        switch (type) {
            case "class": return "bg-blue-100 text-blue-700 hover:bg-blue-200"
            case "mentorship": return "bg-green-100 text-green-700 hover:bg-green-200"
            case "doubt": return "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
            case "personal": return "bg-purple-100 text-purple-700 hover:bg-purple-200"
            default: return "bg-slate-100 text-slate-700 hover:bg-slate-200"
        }
    }

    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900">
                        {format(currentDate, "MMMM yyyy")}
                    </h2>
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onMonthChange(subMonths(currentDate, 1))}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onMonthChange(addMonths(currentDate, 1))}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                <Button size="sm" onClick={() => onDateClick(new Date())}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Schedule
                </Button>
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 min-h-[500px] flex flex-col">
                {/* Weekday Headers */}
                <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50">
                    {weekDays.map((day) => (
                        <div key={day} className="py-2 text-center text-xs font-semibold text-slate-500 uppercase tracking-widest">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Days */}
                <div className="grid grid-cols-7 flex-1 auto-rows-fr">
                    {calendarDays.map((day, dayIdx) => {
                        const daySchedules = schedules.filter(s => isSameDay(new Date(s.date), day))

                        return (
                            <div
                                key={day.toString()}
                                onClick={() => onDateClick(day)}
                                className={cn(
                                    "min-h-[100px] p-2 border-b border-r border-slate-100 transition-colors hover:bg-slate-50/50 cursor-pointer relative group",
                                    !isSameMonth(day, monthStart) && "bg-slate-50 text-slate-400",
                                    isToday(day) && "bg-blue-50/10"
                                )}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span
                                        className={cn(
                                            "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                                            isToday(day) ? "bg-blue-600 text-white" : "text-slate-700"
                                        )}
                                    >
                                        {format(day, "d")}
                                    </span>
                                </div>

                                <div className="space-y-1">
                                    {daySchedules.map((schedule) => (
                                        <div
                                            key={schedule.id}
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                onEventClick(schedule)
                                            }}
                                            className={cn(
                                                "text-xs px-1.5 py-1 rounded-md truncate font-medium transition-all shadow-sm cursor-pointer border border-transparent hover:scale-[1.02]",
                                                getTypeColor(schedule.type)
                                            )}
                                        >
                                            {schedule.startTime} {schedule.title}
                                        </div>
                                    ))}
                                    {/* Placeholder for adding on hover */}
                                    <div className="opacity-0 group-hover:opacity-100 absolute bottom-1 right-1 transition-opacity">
                                        <div className="bg-slate-100 p-1 rounded-full text-slate-400 hover:bg-blue-100 hover:text-blue-600">
                                            <Plus className="w-3 h-3" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Legend */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Live Class
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> Mentorship
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span> Doubt Clearing
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Personal
                </div>
            </div>
        </div>
    )
}
