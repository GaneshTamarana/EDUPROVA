"use client"

import React, { useState } from "react"
import { User, Camera, Upload, Pencil, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function MentorIdentitySection() {
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        displayName: "Vikram Malhotra",
        username: "@vikram_m",
        location: "Bangalore, India"
    })

    const handleSave = () => {
        // Here you would typically make an API call
        toast.success("Identity details saved successfully")
        setIsEditing(false)
    }

    const handleCancel = () => {
        setIsEditing(false)
        // Reset data if needed
    }

    return (
        <section id="identity" className="scroll-mt-20">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                        <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Mentor Identity & Branding</h2>
                        <p className="text-sm text-slate-500">Manage your public-facing mentor identity.</p>
                    </div>
                </div>

                {!isEditing ? (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsEditing(true)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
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
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            <Check className="w-4 h-4 mr-2" />
                            Save
                        </Button>
                    </div>
                )}
            </div>

            <div className={cn("space-y-8 transition-all duration-200", isEditing ? "opacity-100" : "opacity-90")}>
                {/* Photo */}
                <div className="flex items-start gap-6">
                    <div className="relative group">
                        <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-sm flex items-center justify-center overflow-hidden">
                            <span className="text-2xl font-bold text-slate-400">VM</span>
                        </div>
                        {isEditing && (
                            <button className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition-colors cursor-pointer">
                                <Camera className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                    <div className="flex-1 space-y-1 pt-2">
                        <h3 className="font-semibold text-slate-900">Profile Photo</h3>
                        <p className="text-sm text-slate-500 mb-3">
                            Upload a professional photo.
                        </p>
                        {isEditing && (
                            <Button variant="outline" size="sm" className="gap-2">
                                <Upload className="w-4 h-4" /> Upload Photo
                            </Button>
                        )}
                    </div>
                </div>

                <div className="h-[1px] w-full bg-slate-100" />

                {/* Identity Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-900">Display Name</label>
                        <Input
                            disabled={!isEditing}
                            value={formData.displayName}
                            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                            placeholder="e.g. John Doe"
                            className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-600 border-transparent shadow-none px-0")}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-900">Public Username / Slug</label>
                        <Input
                            disabled={!isEditing}
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            placeholder="@username"
                            className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-600 border-transparent shadow-none px-0")}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-900">Location</label>
                        <Input
                            disabled={!isEditing}
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            placeholder="City, Country"
                            className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-600 border-transparent shadow-none px-0")}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
