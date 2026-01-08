'use client';

import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
        }
    };

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollAmount = 336; // Card width (320) + gap (16)

            const targetScrollLeft = direction === "left"
                ? container.scrollLeft - scrollAmount
                : container.scrollLeft + scrollAmount;

            container.scrollTo({
                left: targetScrollLeft,
                behavior: "smooth"
            });
        }
    };

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener("scroll", handleScroll);
            handleScroll(); // Check initial state
            return () => container.removeEventListener("scroll", handleScroll);
        }
    }, []);

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 h-full relative group">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Running Courses</h3>
                <div className="flex gap-2">
                    <button
                        onClick={() => scroll("left")}
                        disabled={!showLeftArrow}
                        className={`p-1.5 rounded-full border border-gray-200 transition-all duration-200 ${showLeftArrow
                            ? "bg-white text-gray-700 hover:bg-gray-50 shadow-sm cursor-pointer"
                            : "bg-gray-50 text-gray-300 border-transparent cursor-not-allowed"
                            }`}
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        disabled={!showRightArrow}
                        className={`p-1.5 rounded-full border border-gray-200 transition-all duration-200 ${showRightArrow
                            ? "bg-white text-gray-700 hover:bg-gray-50 shadow-sm cursor-pointer"
                            : "bg-gray-50 text-gray-300 border-transparent cursor-not-allowed"
                            }`}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollContainerRef}
                className="flex gap-4 overflow-x-auto pb-4 scroll-smooth scrollbar-hide -mx-2 px-2"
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
                        className="w-[320px] min-w-[320px]"
                    />
                ))}
            </div>
        </div>
    );
};
