"use client"

import React, { useState, useEffect } from "react"
import { Sparkles, Clock, IndianRupee, Users, Pencil, Check, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import apiClient from "@/lib/api-client"

export function MentorshipConfigSection() {
    const [isEditing, setIsEditing] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    // Form State
    const [isActive, setIsActive] = useState(true)
    const [mentorshipTypes, setMentorshipTypes] = useState<Record<string, boolean>>({
        "1:1 Mentorship": true,
        "Group Mentorship": false,
        "Mock Interviews": true,
        "Career Guidance": true
    })
    const [sessionDuration, setSessionDuration] = useState("45 Minutes")
    const [sessionPrice, setSessionPrice] = useState(500)
    const [maxStudents, setMaxStudents] = useState(1)

    // Fetch data
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await apiClient.get('/users/profile')
                const user = response.data

                if (user.mentorshipTypes) setMentorshipTypes(user.mentorshipTypes)
                if (user.sessionDuration) setSessionDuration(user.sessionDuration)
                if (user.sessionPrice) setSessionPrice(user.sessionPrice)
                if (user.maxStudentsPerSlot) setMaxStudents(user.maxStudentsPerSlot)
                if (user.isMentorshipActive !== undefined) setIsActive(user.isMentorshipActive)

            } catch (error) {
                console.error("Failed to fetch mentorship config:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleSave = async () => {
        try {
            const formData = new FormData();
            formData.append('mentorshipTypes', JSON.stringify(mentorshipTypes));
            formData.append('sessionDuration', sessionDuration);
            formData.append('sessionPrice', sessionPrice.toString());
            formData.append('maxStudentsPerSlot', maxStudents.toString());
            formData.append('isMentorshipActive', isActive.toString());

            await apiClient.patch('/users/profile', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            toast.success("Mentorship settings saved")
            setIsEditing(false)
        } catch (error) {
            console.error("Failed to save mentorship settings:", error)
            toast.error("Failed to save settings")
        }
    }

    const handleCancel = () => {
        setIsEditing(false)
        // Ideally fetch data again to revert
    }

    const toggleType = (label: string) => {
        if (!isEditing) return
        setMentorshipTypes(prev => ({
            ...prev,
            [label]: !prev[label]
        }))
    }

    return (
        <section id="mentorship-config" className="scroll-mt-20">
            {isLoading ? (
                <div className="p-4">Loading configuration...</div>
            ) : (
                <>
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
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <label className="text-sm font-medium text-slate-700 mr-2">Mentorship Active</label>
                                <Switch
                                    checked={isActive}
                                    onCheckedChange={(val) => {
                                        // Allow toggling active state even without full edit mode if desired, 
                                        // or force edit mode. Let's force edit mode for consistency or allow implicit edit?
                                        // Let's keep it tied to edit mode for safety or just direct toggle?
                                        // For UX, typically this is a quick toggle. Let's make it work only in edit mode for consistency.
                                        if (isEditing) setIsActive(val)
                                    }}
                                    disabled={!isEditing}
                                    className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent"
                                />
                            </div>

                            {!isEditing ? (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setIsEditing(true)}
                                    className="text-pink-600 hover:text-pink-700 hover:bg-pink-50"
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
                                        className="bg-pink-600 hover:bg-pink-700 text-white"
                                    >
                                        <Check className="w-4 h-4 mr-2" />
                                        Save
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={cn("space-y-8 transition-all duration-200", isEditing ? "" : "opacity-90 pointer-events-none")}>
                        {/* Mentorship Types */}
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-slate-900">Mentorship Types Offered</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {Object.keys(mentorshipTypes).map((label) => {
                                    const active = mentorshipTypes[label]
                                    return (
                                        <div
                                            key={label}
                                            onClick={() => toggleType(label)}
                                            className={cn(
                                                "p-4 rounded-xl border-2 cursor-pointer transition-all",
                                                active
                                                    ? "border-pink-500 bg-pink-50"
                                                    : "border-slate-200 hover:border-pink-200",
                                                !isEditing && "cursor-default"
                                            )}
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <span className={cn("text-sm font-semibold", active ? "text-pink-700" : "text-slate-700")}>
                                                    {label}
                                                </span>
                                                {active && <div className="w-2 h-2 rounded-full bg-pink-500" />}
                                            </div>
                                            <p className="text-xs text-slate-500">{active ? 'Active' : 'Inactive'}</p>
                                        </div>
                                    )
                                })}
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
                                    value={sessionDuration}
                                    onChange={(e) => setSessionDuration(e.target.value)}
                                    disabled={!isEditing}
                                    className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-50 disabled:text-slate-900"
                                >
                                    <option>30 Minutes</option>
                                    <option>45 Minutes</option>
                                    <option>60 Minutes</option>
                                    <option>90 Minutes</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                    <IndianRupee className="w-4 h-4 text-slate-500" />
                                    Price per Session
                                </label>
                                <Input
                                    type="number"
                                    value={sessionPrice}
                                    onChange={(e) => setSessionPrice(Number(e.target.value))}
                                    disabled={!isEditing}
                                    placeholder="0.00"
                                    className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none px-0")}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-900 flex items-center gap-2">
                                    <Users className="w-4 h-4 text-slate-500" />
                                    Max Students per Slot
                                </label>
                                <Input
                                    type="number"
                                    value={maxStudents}
                                    onChange={(e) => setMaxStudents(Number(e.target.value))}
                                    disabled={!isEditing}
                                    placeholder="1"
                                    className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none px-0")}
                                />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </section>
    )
}
