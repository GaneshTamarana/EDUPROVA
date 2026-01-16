"use client"

import React from "react"
import { Sparkles, Clock, IndianRupee, Users } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export function MentorshipConfigSection() {
    return (
        <section id="mentorship-config" className="scroll-mt-20">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-pink-100 rounded-lg">
                        <Sparkles className="w-5 h-5 text-pink-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Mentorship Configuration</h2>
                        <p className="text-sm text-slate-500">Manage your mentorship sessions and pricing.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-slate-700 mr-2">Mentorship Active</label>
                    <Switch defaultChecked={true} className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                </div>
            </div>

            <div className="space-y-8">
                {/* Mentorship Types */}
                <div className="space-y-3">
                    <label className="text-sm font-medium text-slate-900">Mentorship Types Offered</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { label: "1:1 Mentorship", active: true },
                            { label: "Group Mentorship", active: false },
                            { label: "Mock Interviews", active: true },
                            { label: "Career Guidance", active: true }
                        ].map((type) => (
                            <div key={type.label} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${type.active ? 'border-pink-500 bg-pink-50' : 'border-slate-200 hover:border-pink-200'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`text-sm font-semibold ${type.active ? 'text-pink-700' : 'text-slate-700'}`}>{type.label}</span>
                                    {type.active && <div className="w-2 h-2 rounded-full bg-pink-500" />}
                                </div>
                                <p className="text-xs text-slate-500">{type.active ? 'Active' : 'Inactive'}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="h-[1px] w-full bg-slate-100" />

                {/* Session Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                            <Clock className="w-4 h-4 text-slate-500" />
                            Session Duration
                        </label>
                        <select
                            defaultValue="45 Minutes"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <option>30 Minutes</option>
                            <option>45 Minutes</option>
                            <option>60 Minutes</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                            <IndianRupee className="w-4 h-4 text-slate-500" />
                            Price per Session
                        </label>
                        <Input type="number" defaultValue="500" placeholder="0.00" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                            <Users className="w-4 h-4 text-slate-500" />
                            Max Students per Slot
                        </label>
                        <Input type="number" defaultValue="1" placeholder="1" />
                    </div>
                </div>
            </div>
        </section>
    )
}
