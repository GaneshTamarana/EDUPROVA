"use client"

import React from "react"
import { Eye, Shield, Users, MessageSquare } from "lucide-react"
import { Switch } from "@/components/ui/switch"

export function VisibilityControlsSection() {
    return (
        <section id="visibility" className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-100 rounded-lg">
                    <Shield className="w-5 h-5 text-slate-600" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Visibility & Profile Controls</h2>
                    <p className="text-sm text-slate-500">Control your privacy and student interactions.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-4 border rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-start gap-3">
                        <Eye className="w-5 h-5 text-slate-400 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-medium text-slate-900">Public Mentor Profile</h4>
                            <p className="text-xs text-slate-500">Make your profile visible to all students</p>
                        </div>
                    </div>
                    <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-start gap-3">
                        <Users className="w-5 h-5 text-slate-400 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-medium text-slate-900">Allow Student Bookings</h4>
                            <p className="text-xs text-slate-500">Enable new session requests</p>
                        </div>
                    </div>
                    <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-start gap-3">
                        {/* Using a generic icon for pricing visibility if IndianRupee not desired here, but Eye/Shield works */}
                        <Eye className="w-5 h-5 text-slate-400 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-medium text-slate-900">Show Pricing Publicly</h4>
                            <p className="text-xs text-slate-500">Display session prices on your card</p>
                        </div>
                    </div>
                    <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-start gap-3">
                        <MessageSquare className="w-5 h-5 text-slate-400 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-medium text-slate-900">Allow Direct Messages</h4>
                            <p className="text-xs text-slate-500">Students can chat before booking</p>
                        </div>
                    </div>
                    <Switch className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent" />
                </div>
            </div>
        </section>
    )
}
