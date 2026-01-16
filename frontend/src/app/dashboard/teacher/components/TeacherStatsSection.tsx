"use client"

import React from 'react'
import {
    Users,
    Wallet,
    TrendingUp,
    Star,
} from 'lucide-react'
import { StatsCard } from './StatsCard'

export const TeacherStatsSection = () => {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
                title="Active Students"
                value="1,240"
                icon={Users}
                trend="12.4%"
                trendDirection="up"
                delay={0.1}
            />
            <StatsCard
                title="Total Earnings"
                value="₹3,45,000"
                icon={Wallet}
                trend="8.2%"
                trendDirection="up"
                delay={0.2}
            />
            <StatsCard
                title="Avg. Progress"
                value="74%"
                icon={TrendingUp}
                trend="2.1%"
                trendDirection="down"
                delay={0.3}
            />
            <StatsCard
                title="Course Rating"
                value="4.8/5"
                icon={Star}
                trend="0.4%"
                trendDirection="up"
                delay={0.4}
            />
        </div>
    )
}
