"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const courses = [
    { name: "Python", progress: 85 },
    { name: "Java", progress: 72 },
    { name: "Web Dev", progress: 64 },
    { name: "Data Sci", progress: 91 },
]

export function CompletionChart() {
    return (
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 h-full flex flex-col justify-between">
            <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6">Course Completion Rate</h3>
                <div className="space-y-6">
                    {courses.map((course, index) => (
                        <div key={course.name} className="space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-700 font-bold">{course.name}</span>
                                <span className="text-blue-500 font-bold bg-blue-50 px-2 py-0.5 rounded-md text-sm">
                                    {course.progress}%
                                </span>
                            </div>
                            <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${course.progress}%` }}
                                    transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8">
                <Button className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-fuchsia-500 hover:from-blue-600 hover:to-fuchsia-600 text-white font-semibold shadow-lg shadow-blue-200 transition-all hover:shadow-blue-300">
                    Detailed Analytics
                </Button>
            </div>
        </div>
    )
}
