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
            case "class": return "bg-blue-50 text-blue-700 border-l-4 border-blue-500 shadow-sm shadow-blue-100 hover:shadow-md hover:shadow-blue-200"
            case "mentorship": return "bg-emerald-50 text-emerald-700 border-l-4 border-emerald-500 shadow-sm shadow-emerald-100 hover:shadow-md hover:shadow-emerald-200"
            case "doubt": return "bg-amber-50 text-amber-700 border-l-4 border-amber-400 shadow-sm shadow-amber-100 hover:shadow-md hover:shadow-amber-200"
            case "personal": return "bg-violet-50 text-violet-700 border-l-4 border-violet-500 shadow-sm shadow-violet-100 hover:shadow-md hover:shadow-violet-200"
            default: return "bg-slate-50 text-slate-700 border-l-4 border-slate-400 shadow-sm hover:shadow-md"
        }
    }

    return (
        <div className="bg-[#FFFCF8] rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col h-full font-sans">
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-50">
                <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                        {format(currentDate, "MMMM yyyy")}
                    </h2>
                    <div className="flex gap-1 bg-slate-50 p-1 rounded-xl items-center">
                        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg hover:bg-white hover:shadow-sm transition-all" onClick={() => onMonthChange(subMonths(currentDate, 1))}>
                            <ChevronLeft className="h-4 w-4 text-slate-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg hover:bg-white hover:shadow-sm transition-all" onClick={() => onMonthChange(addMonths(currentDate, 1))}>
                            <ChevronRight className="h-4 w-4 text-slate-600" />
                        </Button>
                    </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 shadow-lg shadow-blue-600/20 active:scale-95 transition-all" onClick={() => onDateClick(new Date())}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Event
                </Button>
            </div>

            {/* Calendar Grid */}
            <div className="flex-1 min-h-[500px] flex flex-col">
                {/* Weekday Headers */}
                <div className="grid grid-cols-7 border-b border-slate-100 bg-[#FFFCF8]">
                    {weekDays.map((day) => (
                        <div key={day} className="py-4 text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Days */}
                <div className="grid grid-cols-7 flex-1 auto-rows-fr bg-slate-200 gap-px border-b border-slate-200">
                    {calendarDays.map((day, dayIdx) => {
                        const daySchedules = schedules.filter(s => isSameDay(new Date(s.date), day))
                        const isCurrentMonth = isSameMonth(day, monthStart)
                        const isTodayDate = isToday(day)

                        return (
                            <div
                                key={day.toString()}
                                onClick={() => onDateClick(day)}
                                className={cn(
                                    "min-h-[120px] p-2 bg-[#FFFCF8] transition-all duration-200 hover:z-10 relative group",
                                    !isCurrentMonth && "bg-slate-50/50",
                                    "hover:shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:bg-[#FFFCF8]"
                                )}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span
                                        className={cn(
                                            "text-sm font-semibold w-8 h-8 flex items-center justify-center rounded-full transition-all",
                                            isTodayDate
                                                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-110"
                                                : isCurrentMonth ? "text-slate-700 font-medium" : "text-slate-300"
                                        )}
                                    >
                                        {format(day, "d")}
                                    </span>
                                    {/* Add button on hover */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-200 scale-90 group-hover:scale-100">
                                        <div className="w-7 h-7 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 cursor-pointer">
                                            <Plus className="w-3.5 h-3.5" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1.5 overflow-hidden">
                                    {daySchedules.map((schedule) => (
                                        <div
                                            key={schedule.id}
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                onEventClick(schedule)
                                            }}
                                            className={cn(
                                                "text-xs px-2 py-1.5 rounded-md truncate font-medium transition-all duration-200 cursor-pointer",
                                                getTypeColor(schedule.type)
                                            )}
                                        >
                                            <div className="flex items-center gap-1.5">
                                                <span className="opacity-75 text-[10px] font-semibold tracking-tight">{schedule.startTime}</span>
                                                <span className="truncate">{schedule.title}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Legend */}
            <div className="p-3 bg-[#FFFCF8] border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-600">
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
