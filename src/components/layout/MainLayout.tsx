import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    BarChart3,
    Users,
    Settings,
    Bell,
    Search,
    ChevronLeft,
    Menu,
    X,
    Sun,
    Moon,
    LogOut,
    User
} from 'lucide-react';
import { cn } from '@/components/ui/BentoGrid';

interface SidebarItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    collapsed?: boolean;
    onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, collapsed, onClick }) => (
    <button
        onClick={onClick}
        className={cn(
            "sidebar-link group",
            active
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "text-text-dim hover:bg-bg-surface hover:text-text-base"
        )}
    >
        <div className={cn("flex-shrink-0", collapsed ? "mx-auto" : "mr-3")}>
            {icon}
        </div>
        {!collapsed && (
            <span className="font-medium text-sm">
                {label}
            </span>
        )}
    </button>
);

interface MainLayoutProps {
    children: React.ReactNode;
    currentPath: string;
    onNavigate: (path: string) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, currentPath, onNavigate }) => {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDarkMode]);

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Overview' },
        { icon: <BarChart3 size={20} />, label: 'Analytics' },
        { icon: <Users size={20} />, label: 'Customers' },
        { icon: <Settings size={20} />, label: 'Settings' },
    ];

    return (
        <div className="flex min-h-screen bg-bg-canvas transition-colors duration-300 overflow-x-hidden text-text-base">
            {/* Desktop Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: collapsed ? 80 : 260 }}
                className="fixed left-0 top-0 h-full border-r border-border-subtle bg-bg-surface/50 backdrop-blur-xl z-40 hidden md:flex flex-col transition-colors"
            >
                <div className="p-6 flex items-center justify-between h-20">
                    {!collapsed && (
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">A</div>
                            <span className="font-bold text-xl tracking-tight">Athesia</span>
                        </div>
                    )}
                    {collapsed && (
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold mx-auto shadow-lg shadow-primary/20">A</div>
                    )}
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <SidebarItem
                            key={item.label}
                            {...item}
                            active={currentPath === item.label}
                            collapsed={collapsed}
                            onClick={() => onNavigate(item.label)}
                        />
                    ))}
                </nav>

                <div className="p-4 space-y-2 mt-auto">
                    <button
                        onClick={() => console.log('Logout clicked')}
                        className={cn(
                            "sidebar-link text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10",
                            collapsed && "justify-center"
                        )}
                    >
                        <LogOut size={20} className={collapsed ? "" : "mr-3"} />
                        {!collapsed && <span className="text-sm font-bold">Logout</span>}
                    </button>

                    <div className="h-px bg-border-subtle my-2" />

                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="w-full p-2 rounded-lg bg-bg-surface border border-border-subtle text-text-dim hover:text-text-base flex items-center justify-center transition-colors shadow-sm"
                    >
                        {collapsed ? <ChevronLeft size={20} className="rotate-180" /> : <ChevronLeft size={20} />}
                    </button>
                </div>
            </motion.aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 md:hidden"
                        />
                        <motion.aside
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            className="fixed left-0 top-0 h-full w-[280px] bg-bg-surface z-[60] md:hidden shadow-2xl flex flex-col"
                        >
                            <div className="p-6 flex items-center justify-between border-b border-border-subtle">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">A</div>
                                    <span className="font-bold text-xl">Athesia</span>
                                </div>
                                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-text-dim">
                                    <X size={24} />
                                </button>
                            </div>
                            <nav className="p-4 space-y-2 flex-1">
                                {menuItems.map((item) => (
                                    <SidebarItem
                                        key={item.label}
                                        {...item}
                                        active={currentPath === item.label}
                                        onClick={() => {
                                            onNavigate(item.label);
                                            setMobileMenuOpen(false);
                                        }}
                                    />
                                ))}
                            </nav>
                            <div className="p-4 border-t border-border-subtle">
                                <button className="flex items-center w-full p-3 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                                    <LogOut size={20} className="mr-3" />
                                    <span className="text-sm font-bold">Logout</span>
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <div className={cn(
                "flex-1 flex flex-col min-w-0 transition-all duration-300",
                "md:pl-[260px]",
                collapsed && "md:pl-[80px]"
            )}>
                {/* Navbar */}
                <header className="h-20 border-b border-border-subtle bg-bg-surface/50 backdrop-blur-md sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="p-2 rounded-lg hover:bg-bg-surface md:hidden text-text-dim"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="hidden sm:flex items-center bg-bg-surface border border-border-subtle rounded-xl px-4 py-2 w-96 max-w-full">
                            <Search size={18} className="text-text-dim mr-2" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent border-none outline-none text-sm w-full text-text-base placeholder:text-text-dim"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2 md:space-x-4">
                        <button
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className="p-2.5 rounded-xl text-text-dim hover:bg-bg-surface transition-all"
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <button className="p-2.5 rounded-xl text-text-dim hover:bg-bg-surface relative">
                            <Bell size={20} />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary border-2 border-bg-surface transition-colors"></span>
                        </button>

                        <div className="h-8 w-px bg-border-subtle mx-2 hidden sm:block transition-colors"></div>

                        <div className="flex items-center space-x-3 cursor-pointer group">
                            <div className="hidden lg:block text-right">
                                <p className="text-xs font-bold leading-none">Alex Rivera</p>
                                <p className="text-[10px] text-text-dim mt-1">Administrator</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4 md:p-8 w-full max-w-[1400px] mx-auto min-h-[calc(100vh-80px)]">
                    {children}
                </main>
            </div>
        </div>
    );
};
