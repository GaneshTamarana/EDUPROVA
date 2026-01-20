"use client"

import React, { useState, useEffect } from "react"
import { FileText, Pencil, Check, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import apiClient from "@/lib/api-client"

export function ProfessionalSummarySection() {
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        title: "Senior Mentor", // Default or fetch if available
        bio: "",
        philosophy: ""
    })
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await apiClient.get('/users/profile')
                const user = response.data
                setFormData(prev => ({
                    ...prev,
                    bio: user.bio || "",
                    title: user.professionalTitle || "",
                    philosophy: user.professionalPhilosophy || ""
                }))
            } catch (error) {
                console.error("Failed to fetch profile:", error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleSave = async () => {
        try {
            const formDataToSend = new FormData();
            formDataToSend.append('bio', formData.bio);
            formDataToSend.append('professionalTitle', formData.title);
            formDataToSend.append('professionalPhilosophy', formData.philosophy);

            await apiClient.patch('/users/profile', formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            toast.success("Professional details saved successfully")
            setIsEditing(false)
        } catch (error) {
            console.error("Failed to save professional summary:", error)
            toast.error("Failed to save changes")
        }
    }

    const handleCancel = () => {
        setIsEditing(false)
        // Optionally revert to original fetched data
    }

    return (
        <section id="professional-summary" className="scroll-mt-20">
            {isLoading ? (
                <div className="p-4">Loading summary...</div>
            ) : (
                <>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-100 rounded-lg">
                                <FileText className="w-5 h-5 text-indigo-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Professional Headline & About</h2>
                                <p className="text-sm text-slate-500">Define how you appear on your public mentor profile.</p>
                            </div>
                        </div>

                        {!isEditing ? (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setIsEditing(true)}
                                className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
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
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white"
                                >
                                    <Check className="w-4 h-4 mr-2" />
                                    Save
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className={cn("space-y-6 transition-all duration-200", isEditing ? "opacity-100" : "opacity-90")}>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-900">Professional Title</label>
                            <Input
                                disabled={!isEditing}
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="e.g. Senior Software Engineer"
                                className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none px-0")}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-900">Short Bio</label>
                            <Textarea
                                disabled={!isEditing}
                                value={formData.bio}
                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                className={cn("min-h-[100px] bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none resize-none px-0")}
                                placeholder="Tell students about yourself (max 3-4 lines)..."
                            />
                            {isEditing && (
                                <p className={`text-xs text-right ${formData.bio.length > 300 ? 'text-red-500' : 'text-slate-500'}`}>
                                    {formData.bio.length} / 300 characters
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-900">Teaching Philosophy (Optional)</label>
                            <Textarea
                                disabled={!isEditing}
                                value={formData.philosophy}
                                onChange={(e) => setFormData({ ...formData, philosophy: e.target.value })}
                                className={cn("min-h-[80px] bg-white", !isEditing && "bg-slate-50 text-slate-900 border-transparent shadow-none resize-none px-0")}
                                placeholder="What is your approach to teaching?"
                            />
                        </div>
                    </div>
                </>
            )}
        </section>
    )
}
