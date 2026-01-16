"use client"

import React from "react"
import { Bell, Mail, MessageSquare, Calendar } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"

export function TeacherNotificationSection() {
    return (
        <section id="notifications" className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-yellow-100 rounded-lg">
                    <Bell className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Notifications</h2>
                    <p className="text-sm text-slate-500">Choose what you want to be notified about.</p>
                </div>
            </div>

            <div className="space-y-6">

                {/* General */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">General Activity</h3>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-base font-medium text-slate-900">New Student Enrollment</label>
                            <p className="text-sm text-slate-500">Get notified when a student enrolls in your course.</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-base font-medium text-slate-900">Course Completion</label>
                            <p className="text-sm text-slate-500">Get notified when a student completes a course.</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                    </div>
                </div>

                <div className="h-[1px] w-full bg-slate-100" />

                {/* Mentorship */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> Mentorship & Requests
                    </h3>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-base font-medium text-slate-900">New Mentorship Request</label>
                            <p className="text-sm text-slate-500">Receive alerts for new mentorship booking requests.</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-base font-medium text-slate-900">Session Reminders</label>
                            <p className="text-sm text-slate-500">Get reminded 15 mins before a session starts.</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                    </div>
                </div>

                <div className="h-[1px] w-full bg-slate-100" />

                {/* Messages */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" /> Messages
                    </h3>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-base font-medium text-slate-900">Direct Messages</label>
                            <p className="text-sm text-slate-500">Receive notifications for new messages from students.</p>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-base font-medium text-slate-900">Email Digest</label>
                            <p className="text-sm text-slate-500">Receive a daily summary of unread messages.</p>
                        </div>
                        <Switch className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button variant="outline">Reset to Default</Button>
                </div>
            </div>
        </section>
    )
}
