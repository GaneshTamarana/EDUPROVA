"use client"

import * as React from "react"
import { Label, Pie, PieChart, Tooltip, ResponsiveContainer, Cell } from "recharts"

const chartData = [
    { source: "Courses", earnings: 390000, color: "#2563eb" },
    { source: "Mentorship", earnings: 90000, color: "#16a34a" },
    { source: "Bonuses", earnings: 15000, color: "#d97706" },
]

export function EarningsBreakdownChart() {
    const totalEarnings = React.useMemo(() => {
        return chartData.reduce((acc, curr) => acc + curr.earnings, 0)
    }, [])

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full flex flex-col">
            <div className="mb-4">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Earnings Breakdown</h3>
                <p className="text-sm text-muted-foreground">Revenue sources distribution</p>
            </div>
            <div className="h-[300px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Tooltip
                            formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Earnings']}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Pie
                            data={chartData}
                            dataKey="earnings"
                            nameKey="source"
                            innerRadius={60}
                            outerRadius={80}
                            strokeWidth={5}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                            <Label
                                content={({ viewBox }) => {
                                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                        return (
                                            <text
                                                x={viewBox.cx}
                                                y={viewBox.cy}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                            >
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={viewBox.cy}
                                                    className="fill-zinc-900 dark:fill-zinc-100 text-2xl font-bold"
                                                >
                                                    {totalEarnings.toLocaleString()}
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) + 24}
                                                    className="fill-muted-foreground text-sm"
                                                >
                                                    Total
                                                </tspan>
                                            </text>
                                        )
                                    }
                                    return null;
                                }}
                            />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-4">
                    {chartData.map((item) => (
                        <div key={item.source} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-sm text-gray-600 dark:text-gray-300">{item.source}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
