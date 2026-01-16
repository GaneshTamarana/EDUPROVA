"use client"

import React from 'react';
import { LucideIcon, ArrowUp, ArrowDown, ArrowUpRight } from 'lucide-react';
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    description?: string;
    className?: string;
    variant?: "default" | "blue" | "purple" | "green" | "orange" | "pink";
    delay?: number;
}

export const StatsCard = ({
    title,
    value,
    icon: Icon,
    trend,
    trendDirection,
    className,
    delay = 0
}: {
    title: string;
    value: string | number;
    icon: LucideIcon;
    trend?: string;
    trendDirection?: 'up' | 'down';
    className?: string;
    delay?: number;
    // Keeping these for backward compatibility if needed, though visual style will change
    description?: string;
    variant?: any;
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: delay, ease: "easeOut" }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={cn(
                "rounded-[32px] p-6 bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group cursor-pointer",
                className
            )}
        >
            <div className="flex justify-between items-start mb-8">
                <div className="p-3.5 bg-slate-50 rounded-2xl group-hover:bg-violet-50 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6 text-slate-600 group-hover:text-violet-600 transition-colors" />
                </div>
                <div className="p-2 rounded-full hover:bg-slate-50 text-slate-300 hover:text-slate-600 transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</h3>
                <div className="flex items-end gap-3">
                    <span className="text-2xl xl:text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
                    {trend && (
                        <div className={cn(
                            "flex items-center gap-1 text-xs font-bold mb-1.5 px-2 py-0.5 rounded-full select-none",
                            trendDirection === 'up'
                                ? "text-emerald-600 bg-emerald-50"
                                : "text-rose-600 bg-rose-50"
                        )}>
                            {trendDirection === 'up' ? (
                                <ArrowUp className="w-3 h-3" />
                            ) : (
                                <ArrowDown className="w-3 h-3" />
                            )}
                            {trend}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};
