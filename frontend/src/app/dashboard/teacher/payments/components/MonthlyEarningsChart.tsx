"use client"

import { Bar, BarChart, CartesianGrid, Rectangle, XAxis, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
    { month: "Jan", earnings: 45000 },
    { month: "Feb", earnings: 52000 },
    { month: "Mar", earnings: 48000 },
    { month: "Apr", earnings: 61000 },
    { month: "May", earnings: 55000 },
    { month: "Jun", earnings: 67000 },
    { month: "Jul", earnings: 72000 },
    { month: "Aug", earnings: 65000 },
    { month: "Sep", earnings: 85000 },
    { month: "Oct", earnings: 92000 },
    { month: "Nov", earnings: 88000 },
    { month: "Dec", earnings: 95000 },
]

export function MonthlyEarningsChart() {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Monthly Earnings</h3>
                <p className="text-sm text-muted-foreground">Income breakdown for the past 12 months</p>
            </div>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            style={{ fontSize: '12px', fill: '#6b7280' }}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar
                            dataKey="earnings"
                            strokeWidth={2}
                            radius={[4, 4, 0, 0]}
                            fill="#2563eb"
                            activeBar={({ ...props }) => {
                                return (
                                    <Rectangle
                                        {...props}
                                        fillOpacity={0.8}
                                        stroke={props.payload.fill}
                                        strokeDasharray={4}
                                        strokeDashoffset={4}
                                    />
                                )
                            }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
