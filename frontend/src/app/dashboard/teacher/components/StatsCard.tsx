"use client"

import React from 'react';
import { LucideIcon } from 'lucide-react';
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
    description,
    className,
    variant = "default",
    delay = 0
}: StatsCardProps) => {

    const variants = {
        default: {
            wrapper: "bg-white border-zinc-200",
            iconBg: "bg-zinc-100",
            iconColor: "text-zinc-600",
        },
        blue: {
            wrapper: "bg-blue-50 border-blue-100",
            iconBg: "bg-white",
            iconColor: "text-blue-600",
        },
        purple: {
            wrapper: "bg-purple-50 border-purple-100",
            iconBg: "bg-white",
            iconColor: "text-purple-600",
        },
        green: {
            wrapper: "bg-emerald-50 border-emerald-100",
            iconBg: "bg-white",
            iconColor: "text-emerald-600",
        },
        orange: {
            wrapper: "bg-orange-50 border-orange-100",
            iconBg: "bg-white",
            iconColor: "text-orange-600",
        },
        pink: {
            wrapper: "bg-pink-50 border-pink-100",
            iconBg: "bg-white",
            iconColor: "text-pink-600",
        }
    }

    const styles = variants[variant] || variants.default;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: delay, ease: "easeOut" }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={cn(
                "rounded-2xl p-6 shadow-sm border transaction-all cursor-default relative overflow-hidden group",
                styles.wrapper,
                className
            )}
        >
            {/* Background Decoration */}
            <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/50 blur-2xl group-hover:bg-white/80 transition-colors" />

            <div className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10">
                <h3 className="text-sm font-semibold text-muted-foreground group-hover:text-slate-900 transition-colors">
                    {title}
                </h3>
                <div className={cn("p-2.5 rounded-xl shadow-sm", styles.iconBg)}>
                    <Icon className={cn("h-5 w-5", styles.iconColor)} />
                </div>
            </div>
            <div className="relative z-10">
                <div className="text-2xl font-bold text-slate-900 tracking-tight">{value}</div>
                {description && (
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                        {description}
                    </p>
                )}
            </div>
        </motion.div>
    );
};
