"use client"

import { useState } from "react"
import { ScheduleCalendar } from "./components/ScheduleCalendar"
import { UpcomingScheduleList } from "./components/UpcomingScheduleList"
import { ScheduleModal } from "./components/ScheduleModal"
import { ScheduleItem } from "./types"
import { MOCK_SCHEDULES } from "./data"
import { startOfToday, isSameDay } from "date-fns"
import { toast } from "sonner" // Assuming sonner is installed as per package.json
import { LiveSessionBannerSection } from "./banners/LiveSessionBannerSection"

export default function SchedulePage() {
    const [schedules, setSchedules] = useState<ScheduleItem[]>(MOCK_SCHEDULES)
    const [currentDate, setCurrentDate] = useState(startOfToday())

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedDate, setSelectedDate] = useState<Date>(startOfToday())
    const [editingSchedule, setEditingSchedule] = useState<ScheduleItem | undefined>(undefined)

    // Handlers
    const handleDateClick = (date: Date) => {
        setSelectedDate(date)
        setEditingSchedule(undefined)
        setIsModalOpen(true)
    }

    const handleEventClick = (schedule: ScheduleItem) => {
        setSelectedDate(schedule.date)
        setEditingSchedule(schedule)
        setIsModalOpen(true)
    }

    const handleSaveSchedule = (scheduleData: ScheduleItem | Omit<ScheduleItem, "id">) => {
        if ("id" in scheduleData) {
            // Edit existing
            setSchedules(prev => prev.map(s => s.id === scheduleData.id ? scheduleData as ScheduleItem : s))
            toast.success("Schedule updated successfully")
        } else {
            // Add new
            const newSchedule: ScheduleItem = {
                ...scheduleData,
                id: Math.random().toString(36).substr(2, 9),
            }
            setSchedules(prev => [...prev, newSchedule])
            toast.success("Schedule added successfully")
        }
    }

    const handleDeleteSchedule = (id: string) => {
        setSchedules(prev => prev.filter(s => s.id !== id))
        toast.success("Schedule deleted")
    }

    return (
        <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-500 w-full min-h-screen bg-slate-50/50">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My Schedule</h1>
                    <p className="text-slate-500">Manage your live classes, mentorships, and availability.</p>
                </div>
            </div>

            {/* Live Session Banners */}
            <LiveSessionBannerSection />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
                {/* Main Calendar Area */}
                <div className="lg:col-span-3 h-full">
                    <ScheduleCalendar
                        schedules={schedules}
                        currentDate={currentDate}
                        onMonthChange={setCurrentDate}
                        onDateClick={handleDateClick}
                        onEventClick={handleEventClick}
                    />
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1 h-full">
                    <UpcomingScheduleList schedules={schedules} />
                </div>
            </div>

            {/* Modal */}
            <ScheduleModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveSchedule}
                onDelete={handleDeleteSchedule}
                initialDate={selectedDate}
                initialData={editingSchedule}
            />
        </div>
    )
}