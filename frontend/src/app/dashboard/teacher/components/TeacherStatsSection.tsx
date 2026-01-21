"use client"

import React from 'react'
import {
    Users,
    Wallet,
    TrendingUp,
    Star,
} from 'lucide-react'
import { StatsCard } from './StatsCard'
import { useSession } from 'next-auth/react'
import apiClient from '@/lib/api-client'

export const TeacherStatsSection = () => {
    const { data: session, status } = useSession()
    const [activeStudentsCount, setActiveStudentsCount] = React.useState<string>("...")
    const [activeStudentsTrend, setActiveStudentsTrend] = React.useState<{ value: string, direction: 'up' | 'down' | 'neutral' }>({ value: "...", direction: 'neutral' })

    React.useEffect(() => {
        if (status === 'authenticated') {
            const fetchActiveStudents = async () => {
                try {
                    const response = await apiClient.get('/users/stats/active-students');
                    // Format the number with commas
                    const formattedCount = response.data.count.toLocaleString();
                    setActiveStudentsCount(formattedCount);
                    setActiveStudentsTrend({
                        value: `${Math.abs(response.data.growthPercentage)}%`,
                        direction: response.data.trendDirection
                    });
                } catch (error) {
                    console.error("Failed to fetch active students count:", error);
                    setActiveStudentsCount("0");
                    setActiveStudentsTrend({ value: "0%", direction: 'neutral' });
                }
            };

            fetchActiveStudents();
        }
    }, [status, session]);

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
                title="Active Students"
                value={activeStudentsCount}
                icon={Users}
                trend={activeStudentsTrend.value}
                trendDirection={activeStudentsTrend.direction as 'up' | 'down'} // Cast as StatsCard expects specific string literals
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
                title="Teacher Rating"
                value="4.8/5"
                icon={Star}
                trend="0.4%"
                trendDirection="up"
                delay={0.4}
            />
        </div>
    )
}
