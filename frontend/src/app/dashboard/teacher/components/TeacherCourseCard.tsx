import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TeacherCourseCardProps {
    id: string | number;
    title: string;
    students: number;
    completion: number;
    status: string;
    image: string;
    className?: string;
}

export const TeacherCourseCard = ({
    id,
    title,
    students,
    completion,
    status,
    image,
    className
}: TeacherCourseCardProps) => {

    const isDraft = status === 'Draft';
    const isActive = status === 'Active';
    const isCompleted = status === 'Completed';

    const getStatusColor = (status: string) => {
        if (isActive) return 'bg-linear-to-r from-blue-600 to-purple-600 text-white border-0 shadow-sm';
        if (isDraft) return 'bg-slate-100 text-slate-600 border-slate-200';
        if (isCompleted) return 'bg-emerald-50 text-emerald-600 border-emerald-200';
        return 'bg-slate-100 text-slate-600'; // Fallback
    };

    return (
        <Link href={`/dashboard/teacher/courses/${id}`}>
            <div className={cn(
                "w-full h-[380px] shrink-0 flex flex-col cursor-pointer group/card bg-white transition-all duration-200 hover:scale-[1.03] shadow-sm hover:shadow-xl rounded-lg overflow-hidden border border-gray-200",
                className
            )}>
                {/* Image Container */}
                <div className="relative w-full h-[157.5px] bg-gray-200 shrink-0">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className={cn(
                            "object-cover transition-opacity",
                            isDraft && "opacity-75 grayscale-[50%]"
                        )}
                    />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-3 min-h-0">
                    {/* Title */}
                    <h3 className="font-bold text-[15px] text-gray-900 leading-[1.3] mb-1 line-clamp-2 h-[39px] group-hover/card:text-blue-600 transition-colors">
                        {title}
                    </h3>

                    {/* Students / "Author" Line - Hide for drafts? User said "Cannot be viewed", implying 0 students or irrelevant. Let's show "Draft Mode" text or hide. */}
                    {!isDraft ? (
                        <p className="text-xs text-gray-500 mb-2 truncate font-medium">
                            {students.toLocaleString()} Students Enrolled
                        </p>
                    ) : (
                        <p className="text-xs text-slate-400 mb-2 truncate font-medium italic">
                            Not live yet
                        </p>
                    )}

                    {/* Rating Section - Hide for Drafts */}
                    {!isDraft && (
                        <div className="flex items-center gap-1 mb-2">
                            <span className="text-sm font-bold text-gray-900">4.8</span>
                            <div className="flex text-amber-400 text-xs">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <svg key={s} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-xs text-gray-500">({(students / 2).toFixed(0)})</span>
                        </div>
                    )}

                    {/* Progress Bar Area - Hide for Drafts */}
                    {!isDraft && (
                        <div className="mt-auto mb-3">
                            <div className="flex justify-between text-[10px] mb-1 text-gray-500 font-medium uppercase tracking-wider">
                                <span>Avg. Progress</span>
                                <span>{completion}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all duration-500",
                                        isCompleted ? "bg-emerald-500" : "bg-indigo-600"
                                    )}
                                    style={{ width: `${completion}%` }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Spacer for Drafts to align Badges at bottom */}
                    {isDraft && <div className="mt-auto" />}

                    {/* Badges */}
                    <div className="flex items-center justify-between gap-2 mt-3">
                        <Badge
                            variant="outline"
                            className={`text-[10px] px-2 py-0.5 border-0 rounded-sm font-bold ${getStatusColor(status)}`}
                        >
                            {status}
                        </Badge>
                    </div>
                </div>
            </div>
        </Link>
    );
};
