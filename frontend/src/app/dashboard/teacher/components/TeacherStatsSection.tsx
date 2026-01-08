"use client"

import React from 'react'
import {
    Users,
    BookOpen,
    GraduationCap,
    IndianRupee,
} from 'lucide-react'
import { StatsCard } from './StatsCard'

export const TeacherStatsSection = () => {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
                title="Total Students"
                value="1,240"
                icon={Users}
                description="+12% from last month"
                variant="blue"
                className=""
            />
            <StatsCard
                title="Total Courses"
                value="6"
                icon={BookOpen}
                description="2 Active Courses"
                variant="purple"
                className=""
            />
            <StatsCard
                title="Avg. Completion"
                value="74%"
                icon={GraduationCap}
                description="+4% increase"
                variant="orange"
                className=""
            />
            <StatsCard
                title="Total Earnings"
                value="₹3,45,000"
                icon={IndianRupee}
                description="+₹45,000 this month"
                variant="green"
                className=""
            />
        </div>
    )
}
