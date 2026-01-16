'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const doubts = [
    {
        id: 1,
        student: "Rahul Sharma",
        course: "Python Full Stack",
        question: "Explain Python decorators",
        status: "New",
        time: "5m ago",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 2,
        student: "Sneha Gupta",
        course: "Data Science Pro",
        question: "What is a p-value?",
        status: "New",
        time: "12m ago",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 3,
        student: "Amit Patel",
        course: "Web Dev Mastery",
        question: "How to center a div?",
        status: "Answered",
        time: "1h ago",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 4,
        student: "Priya Singh",
        course: "UI/UX Design",
        question: "Color theory basics",
        status: "New",
        time: "3h ago",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60"
    }
];

export const StudentDoubtsList = () => {
    const router = useRouter();

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 h-full flex flex-col">
            <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Recent Doubts</h3>
            </div>

            <div className="flex-1 space-y-6">
                {doubts.map((doubt) => (
                    <div key={doubt.id} className="flex items-center gap-4 group cursor-pointer hover:bg-slate-50 p-2 -mx-2 rounded-xl transition-colors">
                        {/* Avatar */}
                        <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-slate-100 bg-slate-100">
                            <Image
                                src={doubt.avatar}
                                alt={doubt.student}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-900 text-sm truncate group-hover:text-blue-600 transition-colors">
                                {doubt.student}
                            </h4>
                            <p className="text-xs text-slate-500 font-medium truncate">
                                {doubt.course}
                            </p>
                        </div>

                        {/* Time */}
                        <div className="text-xs font-semibold text-slate-400 whitespace-nowrap">
                            {doubt.time}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer Button */}
            <div className="mt-8 pt-2">
                <Button
                    variant="secondary"
                    className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold border-0 h-10 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                    onClick={() => router.push('/dashboard/messages')}
                >
                    View All Activity
                </Button>
            </div>
        </div>
    );
};
