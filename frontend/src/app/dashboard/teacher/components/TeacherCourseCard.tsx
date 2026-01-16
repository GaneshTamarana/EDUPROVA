import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Users, Star } from 'lucide-react';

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

    return (
        <Link href={`/dashboard/teacher/courses/${id}`}>
            <div className={cn(
                "w-full h-[400px] shrink-0 flex flex-col cursor-pointer group/card bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300",
                className
            )}>
                {/* Image Container with Overlay Badge */}
                <div className="relative w-full h-48 bg-slate-100 shrink-0">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                        <span className="bg-white/95 backdrop-blur-sm px-3 py-1 text-[10px] font-bold tracking-wider text-slate-700 rounded-full shadow-sm uppercase">
                            Modern Professional Course
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5">
                    {/* Title */}
                    <h3 className="font-bold text-lg text-slate-900 leading-tight mb-3 group-hover/card:text-violet-600 transition-colors">
                        {title}
                    </h3>

                    {/* Stats Row */}
                    <div className="flex items-center gap-4 mb-4 text-xs font-medium text-slate-500">
                        <div className="flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-slate-400" />
                            <span>{students.toLocaleString()} Students Enrolled</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                            <span className="text-amber-500 font-bold">4.8</span>
                            <span className="text-slate-400">(160)</span>
                        </div>
                    </div>

                    {/* Progress Section */}
                    <div className="mt-auto space-y-2 mb-5">
                        <div className="flex justify-between text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                            <span>Avg. Progress</span>
                            <span className="text-slate-600">{completion}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                                style={{ width: `${completion}%` }}
                            />
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-auto border-t border-slate-50 pt-4">
                        <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-0 rounded-lg px-3 py-1 font-semibold text-xs transition-colors">
                            Running
                        </Badge>
                        <span className="text-xs font-bold text-slate-400 tracking-wider hover:text-slate-600 transition-colors uppercase">
                            Details
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};
