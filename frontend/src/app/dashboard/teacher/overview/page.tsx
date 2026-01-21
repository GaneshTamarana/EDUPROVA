import React from 'react';
import { TeacherStatsSection } from '../components/TeacherStatsSection';
import { StudentGrowthChart } from '../components/StudentGrowthChart';
import { CompletionChart } from '../components/CompletionChart';


export default function AnalyticsPage() {
    return (
        <div className="p-8 space-y-8 bg-[#F8F9FC] min-h-screen font-sans">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">Analytics Overview</h1>
                <p className="text-slate-500 font-medium">Detailed insights into your teaching performance and student engagement.</p>
            </div>

            <TeacherStatsSection />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4">
                    <StudentGrowthChart />
                </div>  
                <div className="col-span-3">
                    <CompletionChart />
                </div>
            </div>


        </div>
    );
}
