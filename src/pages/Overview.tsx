import React from 'react';
import { BentoGrid, BentoItem } from '@/components/ui/BentoGrid';
import { StatCard } from '@/components/dashboard/StatCard';
import {
    Users,
    DollarSign,
    Activity,
    ArrowUpRight,
    ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

const Overview: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-text-base transition-colors">Dashboard Overview</h1>
                    <p className="text-text-dim mt-2 text-lg transition-colors">Platform health and key performance indicators.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn-outline group/export relative overflow-hidden">
                        <span className="relative z-10 flex items-center">
                            Export Data <ExternalLink size={16} className="ml-2 group-hover/export:translate-x-0.5 group-hover/export:-translate-y-0.5 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover/export:opacity-100 transition-opacity" />
                    </button>
                    <button className="btn-primary">
                        Create New Report
                    </button>
                </div>
            </div>

            <BentoGrid>
                <BentoItem>
                    <StatCard
                        title="Total Users"
                        value="48,294"
                        change="+12.5%"
                        trend="up"
                        icon={<Users size={20} />}
                    />
                </BentoItem>
                <BentoItem>
                    <StatCard
                        title="Recurring Revenue"
                        value="$142,402"
                        change="+8.2%"
                        trend="up"
                        icon={<DollarSign size={20} />}
                    />
                </BentoItem>
                <BentoItem>
                    <StatCard
                        title="Active Sessions"
                        value="1,284"
                        change="-2.4%"
                        trend="down"
                        icon={<Activity size={20} />}
                    />
                </BentoItem>
                <BentoItem>
                    <StatCard
                        title="Conversion Rate"
                        value="4.82%"
                        change="+1.2%"
                        trend="up"
                        icon={<ArrowUpRight size={20} />}
                    />
                </BentoItem>
            </BentoGrid>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-card p-8 flex flex-col justify-between overflow-hidden group">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-text-base transition-colors">Revenue Growth</h3>
                            <p className="text-sm text-text-dim mt-1 transition-colors">Daily performance</p>
                        </div>
                        <div className="flex items-center bg-bg-canvas border border-border-subtle rounded-lg p-1 transition-colors">
                            <button className="px-3 py-1.5 text-xs font-semibold rounded-md bg-bg-surface shadow-sm text-text-base transition-all">7D</button>
                            <button className="px-3 py-1.5 text-xs font-semibold rounded-md text-text-dim hover:text-text-base transition-colors">30D</button>
                        </div>
                    </div>

                    <div className="flex-1 flex items-end justify-between gap-3 px-2 h-64">
                        {[40, 70, 45, 90, 65, 80, 50, 85, 95, 60, 75, 90].map((height, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${height}%` }}
                                transition={{ delay: i * 0.05, duration: 0.8, ease: "easeOut" }}
                                className="chart-bar group/bar"
                            >
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-text-base text-bg-canvas text-[10px] px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-50">
                                    ${(height * 1234).toLocaleString()}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <div className="glass-card overflow-hidden h-56 relative border-border-subtle hover:border-primary/30 transition-all group cursor-pointer bg-primary/[0.02]">
                        <div className="relative p-9 h-full flex flex-col justify-between">
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                                    <h4 className="font-bold text-primary text-[10px] uppercase tracking-widest">AI Intelligence</h4>
                                </div>
                                <p className="text-text-base font-bold text-2xl leading-tight">Predict churn before it happens</p>
                                <p className="text-text-dim text-xs leading-relaxed max-w-[220px]">Leverage our advanced neural models to identify at-risk accounts with up to 94% accuracy.</p>
                            </div>

                            <button className="flex items-center text-xs font-bold text-primary hover:gap-2 transition-all w-fit group/btn">
                                Read documentation <ArrowUpRight size={14} className="ml-1 opacity-70 group-hover/btn:opacity-100 transition-opacity" />
                            </button>
                        </div>
                    </div>

                    <div className="glass-card p-8 flex flex-col flex-1 transition-colors">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-text-base">Live Logs</h3>
                            <div className="flex items-center text-primary text-[10px] font-bold uppercase tracking-widest">
                                <span className="relative flex h-2 w-2 mr-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Active
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[
                                { user: 'Marc L.', action: 'Pro Upgrade', color: 'text-emerald-500' },
                                { user: 'Julie D.', action: 'New Conversion', color: 'text-blue-500' },
                                { user: 'Thomas M.', action: 'Session Timeout', color: 'text-slate-400' },
                            ].map((activity, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-bg-canvas border border-border-subtle flex items-center justify-center shrink-0 transition-colors">
                                        <Activity size={14} className={activity.color} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-text-base truncate transition-colors">{activity.user}</p>
                                        <p className="text-[11px] text-text-dim transition-colors">{activity.action}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Overview;
