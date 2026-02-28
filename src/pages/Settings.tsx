import React, { useState } from 'react';
import {
    Shield,
    Bell,
    Key,
    CreditCard,
    Layout,
    Globe,
    Trash2,
    ShieldCheck,
    ChevronRight,
    Lock,
    Eye,
    EyeOff,
    Plus,
    Copy,
    CheckCircle2,
    Zap,
    Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/components/ui/BentoGrid';

const SettingsPage: React.FC = () => {
    const [activeSection, setActiveSection] = useState('General');
    const [showPassword, setShowPassword] = useState(false);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    // Using components instead of elements for cleaner prop injection
    const sections = [
        { title: 'General', icon: Layout },
        { title: 'Security', icon: Shield },
        { title: 'Notifications', icon: Bell },
        { title: 'API Keys', icon: Key },
        { title: 'Billing', icon: CreditCard },
    ];

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedKey(id);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    const renderSectionContent = () => {
        switch (activeSection) {
            case 'General':
                return (
                    <motion.div
                        key="general"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        className="space-y-8"
                    >
                        <div className="glass-card p-10">
                            <div className="flex items-center gap-3 mb-10 border-b border-border-subtle pb-6 transition-colors">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-lg shadow-primary/10">
                                    <ShieldCheck size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-text-base transition-colors">Platform Configuration</h3>
                                    <p className="text-xs text-text-dim transition-colors">Appearance and visibility settings</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2.5">
                                    <label className="text-[10px] font-bold text-text-dim uppercase tracking-widest ml-1">Platform Name</label>
                                    <input
                                        type="text"
                                        defaultValue="Athesia Analytics"
                                        className="w-full p-4 bg-bg-canvas border border-border-subtle rounded-2xl text-sm font-medium outline-none focus:ring-2 ring-primary/20 transition-all text-text-base placeholder:text-text-dim"
                                    />
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[10px] font-bold text-text-dim uppercase tracking-widest ml-1">Platform Domain</label>
                                    <div className="flex items-center bg-bg-canvas border border-border-subtle rounded-2xl px-4 focus-within:ring-2 ring-primary/20 transition-all">
                                        <Globe size={16} className="text-text-dim mr-2" />
                                        <input type="text" defaultValue="athesia.io/analytics" className="flex-1 py-4 bg-transparent text-sm font-medium outline-none text-text-base" />
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-4 pt-4">
                                    <label className="text-[10px] font-bold text-text-dim uppercase tracking-widest ml-1">Platform Identity</label>
                                    <div className="flex items-center gap-8 p-10 border-2 border-dashed border-border-subtle rounded-3xl bg-bg-canvas group hover:border-primary transition-all">
                                        <div className="w-20 h-20 rounded-3xl bg-bg-surface shadow-2xl flex items-center justify-center text-primary font-bold text-3xl border border-border-subtle group-hover:scale-110 transition-transform">A</div>
                                        <div>
                                            <p className="text-base font-bold text-text-base transition-colors">Workspace Branding</p>
                                            <p className="text-xs text-text-dim mt-1 max-w-sm transition-colors">This logo will be visible to all users on the platform. SVG or high-res PNG recommended.</p>
                                            <div className="flex gap-4 mt-4">
                                                <button className="text-xs font-bold text-primary hover:underline transition-all">Change Logo</button>
                                                <button className="text-xs font-bold text-rose-500 hover:underline transition-all">Remove</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-8 border-t border-border-subtle flex justify-end gap-3 transition-colors">
                                <button className="btn-outline">Discard changes</button>
                                <button className="btn-primary px-10">Confirm Changes</button>
                            </div>
                        </div>

                        {/* Danger Zone */}
                        <div className="p-10 rounded-[2.5rem] bg-rose-500/[0.02] border border-rose-500/10 transition-colors">
                            <div className="flex items-start gap-4 mb-8">
                                <div className="p-3 bg-rose-500 text-white rounded-2xl shadow-lg shadow-rose-500/20">
                                    <Trash2 size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-rose-500 transition-colors">Danger Zone</h3>
                                    <p className="text-sm text-rose-500/60 mt-1 transition-colors">Irreversible administrative actions.</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-bg-surface rounded-2xl border border-rose-500/10 gap-4 transition-colors">
                                <div className="text-center sm:text-left text-rose-900 dark:text-rose-200 transition-colors">
                                    <p className="text-sm font-bold">Archive Workspace</p>
                                    <p className="text-xs opacity-70">Project will become read-only for all members.</p>
                                </div>
                                <button className="w-full sm:w-auto px-6 py-2.5 bg-rose-500 text-white rounded-xl text-xs font-bold hover:bg-rose-600 shadow-lg shadow-rose-500/20 transition-all">Archive Project</button>
                            </div>
                        </div>
                    </motion.div>
                );

            case 'Security':
                return (
                    <motion.div
                        key="security"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        className="glass-card p-10 space-y-10"
                    >
                        <div className="flex items-center gap-3 border-b border-border-subtle pb-6">
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shadow-lg shadow-indigo-500/10">
                                <Lock size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-base">Security & Authentication</h3>
                                <p className="text-xs text-text-dim">Manage your access and protection layers</p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2.5">
                                    <label className="text-[10px] font-bold text-text-dim uppercase tracking-widest ml-1">Current Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••••••"
                                            className="w-full p-4 bg-bg-canvas border border-border-subtle rounded-2xl text-sm font-medium outline-none focus:ring-2 ring-primary/20 transition-all text-text-base"
                                        />
                                        <button
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-dim hover:text-text-base"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[10px] font-bold text-text-dim uppercase tracking-widest ml-1">New Password</label>
                                    <input
                                        type="password"
                                        className="w-full p-4 bg-bg-canvas border border-border-subtle rounded-2xl text-sm font-medium outline-none focus:ring-2 ring-primary/20 transition-all text-text-base"
                                    />
                                </div>
                            </div>

                            <div className="p-6 rounded-2xl bg-bg-canvas border border-border-subtle flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                        <Shield size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-text-base">Two-Factor Authentication</p>
                                        <p className="text-xs text-text-dim">Adds an extra layer of security to your account.</p>
                                    </div>
                                </div>
                                <button className="px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-500 text-xs font-bold hover:bg-emerald-500/20 transition-colors">
                                    Enabled
                                </button>
                            </div>

                            <div className="space-y-4">
                                <h4 className="text-sm font-bold text-text-base">Login History</h4>
                                <div className="space-y-3">
                                    {[
                                        { device: 'MacBook Pro, Paris', ip: '192.168.1.1', date: 'Now', status: 'Active' },
                                        { device: 'iPhone 15, Lyon', ip: '172.16.0.42', date: '2 hours ago', status: 'Standby' }
                                    ].map((login, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 bg-bg-canvas/50 border border-border-subtle rounded-xl text-xs">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                                <span className="font-bold text-text-base">{login.device}</span>
                                                <span className="text-text-dim">{login.ip}</span>
                                            </div>
                                            <span className="text-text-dim">{login.date}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-6 border-t border-border-subtle">
                            <button className="btn-outline">Reset Security</button>
                            <button className="btn-primary px-10">Update Security</button>
                        </div>
                    </motion.div>
                );

            case 'Notifications':
                return (
                    <motion.div
                        key="notifications"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        className="glass-card p-10 space-y-10"
                    >
                        <div className="flex items-center gap-3 border-b border-border-subtle pb-6">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-lg shadow-amber-500/10">
                                <Bell size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-base">Notification Preferences</h3>
                                <p className="text-xs text-text-dim">Control how and when you want to be alerted</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {[
                                { title: 'Critical System Alerts', desc: 'Alerts regarding server health and security breaches.', isActive: true },
                                { title: 'Product Updates', desc: 'New feature announcements and platform improvements.', isActive: true },
                                { title: 'Billing Reports', desc: 'Monthly usage summaries and invoice alerts.', isActive: false },
                                { title: 'Marketing Communications', desc: 'Newsletters and informational content.', isActive: false }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-bg-canvas border border-border-subtle group hover:border-primary/30 transition-all">
                                    <div className="max-w-md">
                                        <p className="text-sm font-bold text-text-base">{item.title}</p>
                                        <p className="text-xs text-text-dim mt-1">{item.desc}</p>
                                    </div>
                                    <div className="w-12 h-6 bg-border-subtle rounded-full relative cursor-pointer p-1">
                                        <div className={cn(
                                            "w-4 h-4 rounded-full transition-all duration-300",
                                            item.isActive ? "bg-primary translate-x-6" : "bg-text-dim translate-x-0"
                                        )} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end gap-3 pt-6 border-t border-border-subtle">
                            <button className="btn-primary px-10">Save Preferences</button>
                        </div>
                    </motion.div>
                );

            case 'API Keys':
                return (
                    <motion.div
                        key="apikey"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        className="glass-card p-10 space-y-10"
                    >
                        <div className="flex items-center justify-between border-b border-border-subtle pb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-lg shadow-primary/10">
                                    <Key size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-text-base">API Tokens</h3>
                                    <p className="text-xs text-text-dim">Manage programmatic access to your analytics</p>
                                </div>
                            </div>
                            <button className="btn-primary flex items-center text-xs py-2 px-4">
                                <Plus size={16} className="mr-2" /> Create New Token
                            </button>
                        </div>

                        <div className="space-y-4">
                            {[
                                { name: 'Production Dashboard', key: 'pk_live_4829...4xYz', date: 'March 12, 2024' },
                                { name: 'Staging Environment', key: 'pk_test_1284...9aBc', date: 'Recent' }
                            ].map((token, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-bg-canvas border border-border-subtle group hover:border-primary/50 transition-all">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-bg-surface flex items-center justify-center text-text-dim">
                                                <Zap size={16} />
                                            </div>
                                            <span className="text-sm font-bold text-text-base">{token.name}</span>
                                        </div>
                                        <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Created {token.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <code className="flex-1 bg-bg-surface p-3 rounded-xl border border-border-subtle text-xs font-mono text-text-base overflow-hidden truncate">
                                            {token.key}
                                        </code>
                                        <button
                                            onClick={() => copyToClipboard(token.key, `key-${i}`)}
                                            className="p-3 rounded-xl bg-bg-surface hover:bg-primary/10 hover:text-primary border border-border-subtle transition-all text-text-dim"
                                        >
                                            {copiedKey === `key-${i}` ? <CheckCircle2 size={18} className="text-emerald-500" /> : <Copy size={18} />}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 rounded-2xl bg-primary/[0.03] border border-primary/20">
                            <div className="flex items-start gap-4">
                                <Lock size={20} className="text-primary shrink-0" />
                                <div>
                                    <p className="text-sm font-bold text-primary">Security Recommendation</p>
                                    <p className="text-xs text-text-dim mt-1 max-w-lg leading-relaxed">
                                        Never share your API keys publicly. Use environment variables to store them securely.
                                        Rotating keys every 90 days is highly recommended for production environments.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );

            case 'Billing':
                return (
                    <motion.div
                        key="billing"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        className="space-y-8"
                    >
                        <div className="glass-card p-10">
                            <div className="flex items-center justify-between border-b border-border-subtle pb-6 mb-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shadow-lg shadow-emerald-500/10">
                                        <CreditCard size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-text-base">Subscription Plan</h3>
                                        <p className="text-xs text-text-dim">Current usage and tier management</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="p-8 rounded-3xl bg-primary text-white shadow-2xl shadow-primary/30 relative overflow-hidden group">
                                    <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
                                        <CreditCard size={120} />
                                    </div>
                                    <div className="relative z-10">
                                        <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-6">Current Plan</p>
                                        <h4 className="text-3xl font-bold mb-2">Enterprise Plus</h4>
                                        <p className="text-sm opacity-80">Managing 1.2M events/mo</p>
                                        <div className="mt-10 flex items-baseline gap-1">
                                            <span className="text-4xl font-bold">$499</span>
                                            <span className="text-sm opacity-80">/ month</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col justify-center space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex justify-between text-xs font-bold">
                                            <span className="text-text-base">Event Usage</span>
                                            <span className="text-text-dim">84,122 / 100,000</span>
                                        </div>
                                        <div className="h-2 w-full bg-bg-canvas border border-border-subtle rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: '84%' }} className="h-full bg-primary" />
                                        </div>
                                    </div>
                                    <button className="btn-primary w-full">Manage Subscription</button>
                                    <p className="text-[10px] text-center text-text-dim">Next billing cycle starts April 12, 2024</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-10">
                            <h4 className="text-sm font-bold text-text-base mb-6">Invoicing History</h4>
                            <div className="space-y-3">
                                {[
                                    { id: 'INV-4829', date: 'March 01, 2024', amt: '$499.00', status: 'Paid' },
                                    { id: 'INV-4828', date: 'Feb 01, 2024', amt: '$499.00', status: 'Paid' }
                                ].map((invoice, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-bg-canvas/50 border border-border-subtle rounded-xl text-xs hover:border-primary/30 transition-all cursor-pointer group">
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-text-base">{invoice.id}</span>
                                            <span className="text-text-dim">{invoice.date}</span>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <span className="font-bold text-text-base">{invoice.amt}</span>
                                            <div className="flex items-center gap-2">
                                                <span className="p-1 px-2 rounded-md bg-emerald-500/10 text-emerald-500 font-bold uppercase tracking-tighter scale-90">Paid</span>
                                                <Download size={16} className="text-text-dim group-hover:text-primary" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="space-y-8 pb-20">
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-text-base transition-colors">Workspace Settings</h1>
                <p className="text-text-dim mt-2 text-lg transition-colors">Configure your platform preferences and security.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-full">
                {/* Navigation Sidebar */}
                <div className="lg:col-span-1 space-y-1.5 sticky top-28 h-fit">
                    {sections.map((section, i) => {
                        const Icon = section.icon;
                        return (
                            <button
                                key={i}
                                onClick={() => setActiveSection(section.title)}
                                className={`flex items-center justify-between w-full p-4 rounded-2xl font-bold text-sm transition-all group border ${activeSection === section.title
                                    ? 'bg-bg-surface shadow-xl shadow-primary/5 text-primary border-primary/20'
                                    : 'text-text-dim hover:bg-bg-surface hover:text-text-base border-transparent hover:border-border-subtle'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <Icon
                                        size={20}
                                        className={activeSection === section.title ? "text-primary" : "text-text-dim group-hover:text-text-base"}
                                    />
                                    <span>{section.title}</span>
                                </div>
                                {activeSection === section.title && <ChevronRight size={16} />}
                            </button>
                        );
                    })}
                </div>

                {/* Dynamic Content Area */}
                <div className="lg:col-span-3 min-h-[600px]">
                    <AnimatePresence mode="wait">
                        {renderSectionContent()}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
