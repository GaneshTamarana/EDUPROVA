"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
    { course: "Python Full Stack", completion: 68 },
    { course: "Java Full Stack", completion: 74 },
    { course: "Web Dev", completion: 55 },
    { course: "Data Science", completion: 42 },
    { course: "DevOps", completion: 30 },
]

export function CompletionChart() {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full">
            <div className="mb-4">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Course Completion Rates</h3>
                <p className="text-sm text-muted-foreground">Average student progress per course</p>
            </div>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
                        <CartesianGrid horizontal={true} vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                        <YAxis
                            dataKey="course"
                            type="category"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            width={110}
                            style={{ fontSize: '12px', fill: '#6b7280' }}
                        />
                        <XAxis type="number" hide />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="completion" fill="#8884d8" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
