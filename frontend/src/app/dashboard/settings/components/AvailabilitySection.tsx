"use client"

import React from "react"
import { Calendar, Clock, Globe } from "lucide-react"
import { Switch } from "@/components/ui/switch"

export function AvailabilitySection() {
    return (
        <section id="availability" className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-100 rounded-lg">
                    <Calendar className="w-5 h-5 text-green-600" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Availability & Schedule Preferences</h2>
                    <p className="text-sm text-slate-500">Define when you are available for sessions.</p>
                </div>
            </div>

            <div className="space-y-8">
                {/* Time Zone */}
                <div className="max-w-md space-y-2">
                    <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-slate-500" />
                        Time Zone
                    </label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50">
                        <option>(GMT+05:30) India Standard Time - Kolkata</option>
                        <option>(GMT+00:00) UTC</option>
                        <option>(GMT-08:00) Pacific Time (US & Canada)</option>
                    </select>
                </div>

                <div className="h-[1px] w-full bg-slate-100" />

                {/* Available Days */}
                <div className="space-y-4">
                    <label className="text-sm font-medium text-slate-900">Available Days</label>
                    <div className="flex flex-wrap gap-2">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
                            <div key={day} className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ${['Sat', 'Sun'].includes(day) ? 'bg-slate-100 text-slate-400 hover:bg-slate-200' : 'bg-blue-600 text-white shadow-sm'}`}>
                                {day}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekend Toggle */}
                <div className="flex items-center justify-between p-4 border rounded-xl bg-slate-50">
                    <div className="space-y-0.5">
                        <h4 className="text-sm font-medium text-slate-900">Accept Weekend Sessions</h4>
                        <p className="text-xs text-slate-500">Allow students to book slots on Saturday & Sunday</p>
                    </div>
                    <Switch className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                </div>

                {/* Preferred Slots */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-500" />
                        <label className="text-sm font-medium text-slate-900">Preferred Time Slots</label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                            <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-slate-300" />
                            <div>
                                <span className="block text-sm font-medium text-slate-900">Morning Slots</span>
                                <span className="block text-xs text-slate-500">9:00 AM - 12:00 PM</span>
                            </div>
                        </label>
                        <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                            <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-slate-300" />
                            <div>
                                <span className="block text-sm font-medium text-slate-900">Evening Slots</span>
                                <span className="block text-xs text-slate-500">5:00 PM - 9:00 PM</span>
                            </div>
                        </label>
                    </div>
                </div>

            </div>
        </section>
    )
}
