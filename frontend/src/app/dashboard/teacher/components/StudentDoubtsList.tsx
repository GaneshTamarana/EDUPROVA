import React from 'react';
import { Badge } from "@/components/ui/badge";

const doubts = [
    {
        id: 1,
        student: "Rahul Sharma",
        course: "Python Full Stack",
        question: "Explain Python decorators",
        status: "New",
        time: "2 mins ago"
    },
    {
        id: 2,
        student: "Priya Singh",
        course: "Java Full Stack",
        question: "Difference between abstract class & interface",
        status: "Pending",
        time: "1 hour ago"
    },
    {
        id: 3,
        student: "Amit Patel",
        course: "Web Development",
        question: "How to center a div?",
        status: "Answered",
        time: "3 hours ago"
    },
    {
        id: 4,
        student: "Sneha Gupta",
        course: "Data Science",
        question: "What is a p-value?",
        status: "New",
        time: "5 hours ago"
    }
];

export const StudentDoubtsList = () => {
    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'New': return 'destructive';
            case 'Pending': return 'secondary';
            case 'Answered': return 'outline';
            default: return 'secondary';
        }
    };

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full">
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Recent Student Doubts</h3>
            </div>
            <div className="space-y-4">
                {doubts.map((doubt) => (
                    <div key={doubt.id} className="flex items-start justify-between space-x-4 pb-4 border-b border-zinc-100 dark:border-zinc-800 last:border-0 last:pb-0">
                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none text-zinc-900 dark:text-zinc-100">{doubt.question}</p>
                            <p className="text-xs text-muted-foreground">
                                {doubt.student} • {doubt.course}
                            </p>
                            <p className="text-xs text-muted-foreground">{doubt.time}</p>
                        </div>
                        <Badge variant={getStatusVariant(doubt.status) as any} className="text-xs">{doubt.status}</Badge>
                    </div>
                ))}
            </div>
        </div>
    );
};
