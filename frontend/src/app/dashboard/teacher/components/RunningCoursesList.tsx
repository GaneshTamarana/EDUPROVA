'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { TeacherCourseCard } from './TeacherCourseCard';

const courses = [
    {
        id: 1,
        name: "Python Full Stack",
        students: 320,
        completion: 68,
        status: "Running",
        image: "/courses/python.png"
    },
    {
        id: 2,
        name: "Java Full Stack",
        students: 270,
        completion: 74,
        status: "Running",
        image: "/courses/webDevelopment.png"
    },
    {
        id: 3,
        name: "Web Development",
        students: 180,
        completion: 45,
        status: "Upcoming",
        image: "/courses/htmlcss.png"
    },
    {
        id: 4,
        name: "Data Science",
        students: 210,
        completion: 90,
        status: "Completed",
        image: "/courses/ai-new.png"
    }
];

export const RunningCoursesList = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6 px-1">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Running Courses</h3>
                <Link
                    href="/dashboard/teacher/courses"
                    className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                >
                    View All Batches &gt;
                </Link>
            </div>

            <div
                ref={scrollContainerRef}
                className="flex gap-6 overflow-x-auto pb-8 scroll-smooth scrollbar-hide -mx-2 px-2 pt-1"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {courses.map((course) => (
                    <TeacherCourseCard
                        key={course.id}
                        id={course.id}
                        title={course.name}
                        students={course.students}
                        completion={course.completion}
                        status={course.status}
                        image={course.image}
                        className="w-[340px] min-w-[340px]"
                    />
                ))}
            </div>
        </div>
    );
};
