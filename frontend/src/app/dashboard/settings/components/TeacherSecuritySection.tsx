"use client"

import React, { useState } from "react"
import { Shield, Key, Smartphone, LogOut, Pencil, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function TeacherSecuritySection() {
    const [isEditing, setIsEditing] = useState(false)
    const [passwords, setPasswords] = useState({
        current: "",
        new: "",
        confirm: ""
    })
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)

    const handleSave = () => {
        if (passwords.new && passwords.new !== passwords.confirm) {
            toast.error("New passwords do not match")
            return
        }

        // Mock API call
        toast.success("Security settings updated successfully")
        setIsEditing(false)
        setPasswords({ current: "", new: "", confirm: "" }) // clear passwords
    }

    const handleCancel = () => {
        setIsEditing(false)
        setPasswords({ current: "", new: "", confirm: "" })
    }

    const toggleTwoFactor = () => {
        setTwoFactorEnabled(!twoFactorEnabled)
        toast.info(twoFactorEnabled ? "2FA Disabled (Pending Save)" : "2FA Enabled (Pending Save)")
    }

    return (
        <section id="security" className="scroll-mt-20">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                        <Shield className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">Sign in & Security</h2>
                        <p className="text-sm text-slate-500">Manage your password and account security settings.</p>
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

            <div className={cn("space-y-8 transition-all duration-200", isEditing ? "opacity-100" : "opacity-90")}>

                {/* Password Change */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                        <Key className="w-4 h-4 text-slate-500" />
                        Change Password
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-900">Current Password</label>
                            <Input
                                type="password"
                                disabled={!isEditing}
                                value={passwords.current}
                                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                                placeholder="••••••••"
                                className={cn("bg-white", !isEditing && "bg-slate-50 text-slate-600 border-transparent shadow-none px-0")}
                            />
                        </div>
                    </div>
                    {isEditing && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-900">New Password</label>
                                <Input
                                    type="password"
                                    value={passwords.new}
                                    onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                                    placeholder="New password"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-900">Confirm New Password</label>
                                <Input
                                    type="password"
                                    value={passwords.confirm}
                                    onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                                    placeholder="Confirm new password"
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="h-[1px] w-full bg-slate-100" />

                {/* 2FA */}
                <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50">
                    <div className="flex gap-4">
                        <div className="bg-white p-2 h-fit rounded-full border border-slate-100">
                            <Smartphone className="w-6 h-6 text-slate-500" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-slate-900">Two-factor Authentication</h4>
                                {twoFactorEnabled ? (
                                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Enabled</Badge>
                                ) : (
                                    <Badge variant="outline" className="text-slate-500 border-slate-200">Disabled</Badge>
                                )}
                            </div>
                            <p className="text-sm text-slate-500 mt-1 max-w-md">
                                Add an extra layer of security to your account by requiring a code when signing in.
                            </p>
                        </div>
                    </div>
                    <Button
                        variant={twoFactorEnabled ? "destructive" : "outline"}
                        disabled={!isEditing}
                        onClick={toggleTwoFactor}
                        className={cn(!isEditing && "opacity-50")}
                    >
                        {twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
                    </Button>
                </div>

                {/* Sessions */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900">Active Sessions</h3>
                    <div className="border border-slate-100 rounded-lg divide-y divide-slate-100">
                        <div className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-green-500 rounded-full" />
                                <div>
                                    <p className="text-sm font-medium text-slate-900">Windows PC - Chrome</p>
                                    <p className="text-xs text-slate-500">Bangalore, India • Current Session</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 bg-slate-300 rounded-full" />
                                <div>
                                    <p className="text-sm font-medium text-slate-900">iPhone 13 - Safari</p>
                                    <p className="text-xs text-slate-500">Bangalore, India • 2 hours ago</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50 hover:text-red-600">
                                <LogOut className="w-4 h-4 mr-2" />
                                Revoke
                            </Button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
