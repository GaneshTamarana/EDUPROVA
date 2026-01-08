"use client"

import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts"

interface CourseProgressChartProps {
    percentage: number
    color?: string
}

export function CourseProgressChart({ percentage, color = "#2563EB" }: CourseProgressChartProps) {
    const data = [
        {
            name: "progress",
            value: percentage,
            fill: color
        }
    ]

    return (
        <div className="relative w-24 h-24">
            <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                    innerRadius="80%"
                    outerRadius="100%"
                    barSize={10}
                    data={data}
                    startAngle={90}
                    endAngle={-270}
                >
                    <PolarAngleAxis
                        type="number"
                        domain={[0, 100]}
                        angleAxisId={0}
                        tick={false}
                    />
                    <RadialBar
                        background
                        id="progress"
                        dataKey="value"
                        cornerRadius={30}
                    />
                </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-slate-700">{percentage}%</span>
            </div>
        </div>
    )
}
