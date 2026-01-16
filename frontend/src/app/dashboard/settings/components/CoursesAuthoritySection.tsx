"use client"

import React from "react"
import { GraduationCap, ShieldCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function CoursesAuthoritySection() {
    return (
        <section id="courses-authority" className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-100 rounded-lg">
                    <GraduationCap className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Courses & Teaching Authority</h2>
                    <p className="text-sm text-slate-500">Your assigned courses and verified roles.</p>
                </div>
            </div>

            <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="text-sm font-semibold text-slate-700">Courses Handled (3)</h3>
                    <Badge variant="outline" className="bg-white text-green-600 border-green-200 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> Verified Instructor
                    </Badge>
                </div>
                <div className="divide-y divide-slate-100">
                    {[
                        { name: "Full Stack Web Development Bootcamp", role: "Lead Instructor", focus: "Advanced" },
                        { name: "Python for Data Science", role: "Co-Instructor", focus: "Intermediate" },
                        { name: "Java Backend Masterclass", role: "Mentor", focus: "Beginner - Advanced" }
                    ].map((course, idx) => (
                        <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div>
                                <h4 className="font-medium text-slate-900">{course.name}</h4>
                                <p className="text-xs text-slate-500 mt-1">Focus: {course.focus}</p>
                            </div>
                            <div className="text-right">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                    {course.role}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-3 bg-slate-50 text-xs text-slate-500 text-center border-t border-slate-200">
                    Contact admin to request changes to your course assignments.
                </div>
            </div>
        </section>
    )
}
