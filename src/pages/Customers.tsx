import React from 'react';
import { Mail, MoreVertical, Search, UserPlus, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const CustomersPage: React.FC = () => {
    const customers = [
        { name: 'Emma Wilson', email: 'emma@acme.com', plan: 'Enterprise', status: 'Active', spend: '$12,400', color: 'bg-emerald-500' },
        { name: 'James Chen', email: 'james@bolt.io', plan: 'Pro', status: 'Active', spend: '$3,200', color: 'bg-blue-500' },
        { name: 'Sarah Miller', email: 's.miller@web.de', plan: 'Free', status: 'Inactive', spend: '$0', color: 'bg-slate-400' },
        { name: 'Nico Rossi', email: 'nico@design.it', plan: 'Pro', status: 'Active', spend: '$1,800', color: 'bg-blue-500' },
        { name: 'Elena Petrova', email: 'elena@tech.ru', plan: 'Enterprise', status: 'Active', spend: '$15,000', color: 'bg-emerald-500' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-text-base transition-colors">Customers</h1>
                    <p className="text-text-dim mt-2 text-lg transition-colors">Detailed overview of your subscription base.</p>
                </div>
                <button className="btn-primary flex items-center">
                    <UserPlus size={18} className="mr-2" /> Add Customer
                </button>
            </div>

            <div className="glass-card overflow-hidden transition-colors">
                <div className="p-6 border-b border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors">
                    <div className="flex items-center bg-bg-canvas border border-border-subtle rounded-xl px-4 py-2.5 w-full sm:w-96 group focus-within:ring-2 ring-primary/20 transition-all">
                        <Search size={18} className="text-text-dim mr-2 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent border-none outline-none text-sm w-full text-text-base placeholder:text-text-dim"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="btn-outline flex items-center py-2 text-xs">
                            <Filter size={14} className="mr-2" /> Filters
                        </button>
                        <button className="p-2.5 hover:bg-bg-canvas border border-transparent hover:border-border-subtle rounded-xl text-text-dim transition-all">
                            <MoreVertical size={20} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-bg-canvas/50 transition-colors">
                                <th className="p-6 text-[10px] font-bold text-text-dim uppercase tracking-widest border-b border-border-subtle">Customer</th>
                                <th className="p-6 text-[10px] font-bold text-text-dim uppercase tracking-widest border-b border-border-subtle">Plan</th>
                                <th className="p-6 text-[10px] font-bold text-text-dim uppercase tracking-widest border-b border-border-subtle">Status</th>
                                <th className="p-6 text-[10px] font-bold text-text-dim uppercase tracking-widest border-b border-border-subtle">Total Spend</th>
                                <th className="p-6 border-b border-border-subtle"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-subtle">
                            {customers.map((customer, i) => (
                                <motion.tr
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="hover:bg-bg-canvas/40 transition-colors group"
                                >
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-xl ${customer.color} bg-opacity-10 dark:bg-opacity-20 flex items-center justify-center font-bold text-sm tracking-tighter ${customer.color.replace('bg-', 'text-')}`}>
                                                {customer.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-text-base group-hover:text-primary transition-colors">{customer.name}</p>
                                                <p className="text-xs text-text-dim">{customer.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider transition-colors ${customer.plan === 'Enterprise' ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' :
                                            customer.plan === 'Pro' ? 'bg-primary/10 text-primary' : 'bg-bg-canvas border border-border-subtle text-text-dim'
                                            }`}>
                                            {customer.plan}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-1.5 h-1.5 rounded-full ${customer.status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-300 dark:bg-slate-600'}`} />
                                            <span className="text-xs font-semibold text-text-base transition-colors">{customer.status}</span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-sm font-bold text-text-base font-mono transition-colors">{customer.spend}</span>
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-text-dim hover:text-primary transition-colors">
                                                <Mail size={18} />
                                            </button>
                                            <button className="p-2 text-text-dim hover:text-rose-500 transition-colors">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CustomersPage;
