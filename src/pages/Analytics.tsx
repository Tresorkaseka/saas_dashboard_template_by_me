import React from 'react';
import { BentoGrid, BentoItem } from '@/components/ui/BentoGrid';
import { StatCard } from '@/components/dashboard/StatCard';
import { BarChart3, Activity, Globe, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const AnalyticsPage: React.FC = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-text-base transition-colors">Analytics Intelligence</h1>
                <p className="text-text-dim mt-2 text-lg transition-colors">Deep dive into your traffic and conversion metrics.</p>
            </div>

            <BentoGrid>
                <BentoItem colSpan={2}>
                    <div className="h-full flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-text-base">Traffic Sources</h3>
                            <Globe className="text-primary" size={20} />
                        </div>
                        <div className="space-y-4">
                            {[
                                { label: 'Direct', value: 45, color: 'bg-primary' },
                                { label: 'Organic Search', value: 30, color: 'bg-indigo-500' },
                                { label: 'Social Media', value: 15, color: 'bg-emerald-500' },
                                { label: 'Referral', value: 10, color: 'bg-amber-500' },
                            ].map((source, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-sm font-medium text-text-dim">
                                        <span>{source.label}</span>
                                        <span>{source.value}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-bg-canvas border border-border-subtle rounded-full overflow-hidden transition-colors">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${source.value}%` }}
                                            className={`h-full ${source.color} shadow-[0_0_10px_rgba(0,0,0,0.1)]`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </BentoItem>

                <BentoItem>
                    <StatCard
                        title="Bounce Rate"
                        value="32.4%"
                        change="-4.1%"
                        trend="up"
                        icon={<Activity size={20} />}
                    />
                </BentoItem>

                <BentoItem>
                    <StatCard
                        title="Avg. Session"
                        value="4m 32s"
                        change="+12s"
                        trend="up"
                        icon={<Clock size={20} />}
                    />
                </BentoItem>
            </BentoGrid>

            {/* Funnel Section */}
            <div className="glass-card p-10 transition-colors">
                <div className="flex items-center gap-4 mb-10">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-lg shadow-primary/10">
                        <BarChart3 size={24} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-text-base transition-colors">Conversion Funnel</h3>
                        <p className="text-sm text-text-dim">Visitor-to-Customer journey</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                    {[
                        { step: 'Visiting', count: '120,432', drop: '0%', color: 'border-primary' },
                        { step: 'View Product', count: '84,122', drop: '30%', color: 'border-indigo-400' },
                        { step: 'Add to Cart', count: '12,402', drop: '85%', color: 'border-emerald-400' },
                        { step: 'Checkout', count: '8,294', drop: '33%', color: 'border-amber-400' },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-6 rounded-2xl bg-bg-canvas border-l-4 ${item.color} border border-y-border-subtle border-r-border-subtle relative group overflow-hidden transition-colors`}
                        >
                            <div className="relative z-10">
                                <p className="text-xs font-bold text-text-dim uppercase tracking-widest mb-1">{item.step}</p>
                                <p className="text-2xl font-bold text-text-base font-mono transition-colors">{item.count}</p>
                                {i > 0 && (
                                    <div className="mt-3 flex items-center text-[10px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-500/10 px-2 py-1 rounded w-fit">
                                        Dropoff {item.drop}
                                    </div>
                                )}
                            </div>
                            <div className="absolute -right-4 -bottom-4 text-text-dim opacity-5 group-hover:opacity-10 transition-opacity">
                                <BarChart3 size={80} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;
