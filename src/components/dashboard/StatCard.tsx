import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/components/ui/BentoGrid';

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    icon?: React.ReactNode;
    className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, change, trend, icon, className }) => {
    return (
        <div className={cn("space-y-4 h-full flex flex-col justify-between", className)}>
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest transition-colors">
                    {title}
                </span>
                <div className="w-8 h-8 rounded-lg bg-bg-canvas border border-border-subtle flex items-center justify-center text-text-dim group-hover:text-primary transition-all">
                    {icon}
                </div>
            </div>

            <div className="space-y-1">
                <span className="text-3xl font-bold tracking-tight text-text-base font-mono transition-colors">
                    {value}
                </span>
                <div className="flex items-center space-x-1.5">
                    <div className={cn(
                        "flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors",
                        trend === 'up' ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                    )}>
                        {trend === 'up' ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                        {change}
                    </div>
                    <span className="text-[10px] font-medium text-text-dim transition-colors">vs month</span>
                </div>
            </div>

            {/* Perpetual Micro-Interaction */}
            <div className="absolute top-4 right-4 hidden group-hover:block">
                <motion.div
                    animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-1.5 h-1.5 rounded-full bg-primary/40"
                />
            </div>
        </div>
    );
};
