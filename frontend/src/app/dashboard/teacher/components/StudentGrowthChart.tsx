"use client"

import { CartesianGrid, Line, LineChart, XAxis, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
    { month: "January", students: 186 },
    { month: "February", students: 305 },
    { month: "March", students: 237 },
    { month: "April", students: 73 },
    { month: "May", students: 209 },
    { month: "June", students: 214 },
]

export function StudentGrowthChart() {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full">
            <div className="mb-4">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Student Growth</h3>
                <p className="text-sm text-muted-foreground">Monthly enrollment trends</p>
            </div>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={chartData}
                        margin={{
                            left: 10,
                            right: 10,
                            top: 10,
                            bottom: 0
                        }}
                    >
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={10}
                            tickFormatter={(value) => value.slice(0, 3)}
                            style={{ fontSize: '12px', fill: '#6b7280' }}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Line
                            dataKey="students"
                            type="natural"
                            stroke="#2563eb"
                            strokeWidth={3}
                            dot={{ fill: '#2563eb', strokeWidth: 2 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
