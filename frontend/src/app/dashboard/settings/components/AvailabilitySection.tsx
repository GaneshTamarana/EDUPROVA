"use client"

import React, { useState, useEffect } from "react"
import { Calendar, Clock, Globe, Pencil, Check, X } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import apiClient from "@/lib/api-client"

export function AvailabilitySection() {
    const [isEditing, setIsEditing] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const [timeZone, setTimeZone] = useState("(GMT+05:30) India Standard Time - Kolkata")
    const [availableDays, setAvailableDays] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri"])
    const [acceptWeekendSessions, setAcceptWeekendSessions] = useState(false)
    const [preferredSlots, setPreferredSlots] = useState({
        morning: true,
        evening: true
    })

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await apiClient.get('/users/profile')
                const user = response.data

                if (user.timeZone) setTimeZone(user.timeZone)
                if (user.availableDays) setAvailableDays(user.availableDays)
                if (user.acceptWeekendSessions !== undefined) setAcceptWeekendSessions(user.acceptWeekendSessions)
                if (user.preferredSlots) setPreferredSlots(user.preferredSlots)

            } catch (error) {
                console.error("Failed to fetch availability:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleSave = async () => {
        try {
            const formData = new FormData();
            formData.append('timeZone', timeZone);
            formData.append('availableDays', JSON.stringify(availableDays));
            formData.append('acceptWeekendSessions', acceptWeekendSessions.toString());
            formData.append('preferredSlots', JSON.stringify(preferredSlots));

            await apiClient.patch('/users/profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast.success("Availability settings saved")
            setIsEditing(false)
        } catch (error) {
            console.error("Failed to save availability:", error)
            toast.error("Failed to save settings")
        }
    }

    const handleCancel = () => {
        setIsEditing(false)
        // Ideally revert data
    }

    const toggleDay = (day: string) => {
        if (!isEditing) return
        if (availableDays.includes(day)) {
            setAvailableDays(availableDays.filter(d => d !== day))
        } else {
            setAvailableDays([...availableDays, day])
        }
    }

    const toggleSlot = (slot: 'morning' | 'evening') => {
        if (!isEditing) return
        setPreferredSlots(prev => ({
            ...prev,
            [slot]: !prev[slot]
        }))
    }

    return (
        <section id="availability" className="scroll-mt-20">
            {isLoading ? (
                <div className="p-4">Loading availability...</div>
            ) : (
                <>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <Calendar className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Availability & Schedule Preferences</h2>
                                <p className="text-sm text-slate-500">Define when you are available for sessions.</p>
                            </div>
                        </div>

                        {!isEditing ? (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsEditing(true)}
                                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                                <Pencil className="w-4 h-4 mr-2" />
                                Edit
                            </Button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleCancel}
                                    className="text-slate-500 hover:text-slate-700"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Cancel
                                </Button>
                                <Button
                                    size="sm"
                                    onClick={handleSave}
                                    className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                    <Check className="w-4 h-4 mr-2" />
                                    Save
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className={cn("space-y-8 transition-all duration-200", isEditing ? "" : "opacity-90 pointer-events-none")}>
                        {/* Time Zone */}
                        <div className="max-w-md space-y-2">
                            <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                <Globe className="w-4 h-4 text-slate-500" />
                                Time Zone
                            </label>
                            <select
                                value={timeZone}
                                onChange={(e) => setTimeZone(e.target.value)}
                                disabled={!isEditing}
                                className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-50 disabled:text-slate-900"
                            >
                                <option>(GMT+05:30) India Standard Time - Kolkata</option>
                                <option>(GMT+00:00) UTC</option>
                                <option>(GMT-08:00) Pacific Time (US & Canada)</option>
                                <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                                <option>(GMT+01:00) Central European Time</option>
                            </select>
                        </div>

                        <div className="h-[1px] w-full bg-slate-100" />

                        {/* Available Days */}
                        <div className="space-y-4">
                            <label className="text-sm font-medium text-slate-900">Available Days</label>
                            <div className="flex flex-wrap gap-2">
                                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => {
                                    const isSelected = availableDays.includes(day)
                                    const isWeekend = ['Sat', 'Sun'].includes(day)
                                    return (
                                        <div
                                            key={day}
                                            onClick={() => toggleDay(day)}
                                            className={cn(
                                                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer transition-colors",
                                                isSelected
                                                    ? "bg-blue-600 text-white shadow-sm"
                                                    : "bg-slate-100 text-slate-400 hover:bg-slate-200",
                                                !isEditing && "cursor-default"
                                            )}
                                        >
                                            {day}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Weekend Toggle */}
                        <div className="flex items-center justify-between p-4 border rounded-xl bg-slate-50">
                            <div className="space-y-0.5">
                                <h4 className="text-sm font-medium text-slate-900">Accept Weekend Sessions</h4>
                                <p className="text-xs text-slate-500">Allow students to book slots on Saturday & Sunday</p>
                            </div>
                            <Switch
                                checked={acceptWeekendSessions}
                                onCheckedChange={setAcceptWeekendSessions}
                                disabled={!isEditing}
                                className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent"
                            />
                        </div>

                        {/* Preferred Slots */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-slate-500" />
                                <label className="text-sm font-medium text-slate-900">Preferred Time Slots</label>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <label className={cn("flex items-center gap-3 p-3 border rounded-lg transition-colors cursor-pointer", preferredSlots.morning ? "bg-blue-50 border-blue-200" : "hover:bg-slate-50")}>
                                    <input
                                        type="checkbox"
                                        checked={preferredSlots.morning}
                                        onChange={() => toggleSlot('morning')}
                                        disabled={!isEditing}
                                        className="w-4 h-4 text-blue-600 rounded border-slate-300 pointer-events-none"
                                    />
                                    <div>
                                        <span className={cn("block text-sm font-medium", preferredSlots.morning ? "text-blue-900" : "text-slate-900")}>Morning Slots</span>
                                        <span className="block text-xs text-slate-500">9:00 AM - 12:00 PM</span>
                                    </div>
                                </label>
                                <label className={cn("flex items-center gap-3 p-3 border rounded-lg transition-colors cursor-pointer", preferredSlots.evening ? "bg-blue-50 border-blue-200" : "hover:bg-slate-50")}>
                                    <input
                                        type="checkbox"
                                        checked={preferredSlots.evening}
                                        onChange={() => toggleSlot('evening')}
                                        disabled={!isEditing}
                                        className="w-4 h-4 text-blue-600 rounded border-slate-300 pointer-events-none"
                                    />
                                    <div>
                                        <span className={cn("block text-sm font-medium", preferredSlots.evening ? "text-blue-900" : "text-slate-900")}>Evening Slots</span>
                                        <span className="block text-xs text-slate-500">5:00 PM - 9:00 PM</span>
                                    </div>
                                </label>
                            </div>
                        </div>

                    </div>
                </>
            )}
        </section>
    )
}
