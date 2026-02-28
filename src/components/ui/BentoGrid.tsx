import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface BentoGridProps {
    children: React.ReactNode;
    className?: string;
}

export const BentoGrid: React.FC<BentoGridProps> = ({ children, className }) => {
    return (
        <div className={cn("grid grid-cols-1 md:grid-cols-4 gap-6 p-6", className)}>
            {children}
        </div>
    );
};

interface BentoItemProps {
    children: React.ReactNode;
    className?: string;
    colSpan?: 1 | 2 | 3 | 4;
}

export const BentoItem: React.FC<BentoItemProps> = ({ children, className, colSpan = 1 }) => {
    const span = {
        1: 'md:col-span-1',
        2: 'md:col-span-2',
        3: 'md:col-span-3',
        4: 'md:col-span-4'
    }[colSpan];

    return (
        <div className={cn("glass-card bento-item p-8", span, className)}>
            {children}
        </div>
    );
};
