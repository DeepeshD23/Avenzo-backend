import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState, useMemo } from 'react';

export default function Dashboard({ leads = [], stats = {} }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedService, setSelectedService] = useState('');
    const [viewLead, setViewLead] = useState(null);
    const [deleteLeadId, setDeleteLeadId] = useState(null);

    // List of services for filtering
    const services = [
        { value: '', label: 'All Services' },
        { value: 'payroll', label: 'Payroll Automation' },
        { value: 'invoice', label: 'Smart Invoicing' },
        { value: 'crm', label: 'Custom CRM' },
        { value: 'erp', label: 'ERP Integration' },
        { value: 'ai-solutions', label: 'AI Solutions' },
        { value: 'saas', label: 'SaaS Platform' },
        { value: 'laravel', label: 'Laravel Development' },
        { value: 'nextjs', label: 'Next.js App' },
        { value: 'ecommerce', label: 'E-commerce Store' },
        { value: 'enterprise', label: 'Enterprise Systems' },
        { value: 'other', label: 'Other Services' },
    ];

    // Filtered leads
    const filteredLeads = useMemo(() => {
        return leads.filter((lead) => {
            const matchesSearch = 
                lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (lead.company && lead.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
                lead.service.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesService = selectedService ? lead.service === selectedService : true;
            
            return matchesSearch && matchesService;
        });
    }, [leads, searchTerm, selectedService]);

    // Service formatting helper
    const getServiceBadgeProps = (service) => {
        switch (service) {
            case 'payroll': return { bg: 'bg-blue-50 dark:bg-blue-950/40', text: 'text-blue-700 dark:text-blue-300', border: 'border-blue-200 dark:border-blue-900/50', label: 'Payroll' };
            case 'invoice': return { bg: 'bg-cyan-50 dark:bg-cyan-950/40', text: 'text-cyan-700 dark:text-cyan-300', border: 'border-cyan-200 dark:border-cyan-900/50', label: 'Smart Invoice' };
            case 'crm': return { bg: 'bg-emerald-50 dark:bg-emerald-950/40', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-900/50', label: 'CRM' };
            case 'erp': return { bg: 'bg-indigo-50 dark:bg-indigo-950/40', text: 'text-indigo-700 dark:text-indigo-300', border: 'border-indigo-200 dark:border-indigo-900/50', label: 'ERP' };
            case 'ai-solutions': return { bg: 'bg-purple-50 dark:bg-purple-950/40', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-200 dark:border-purple-900/50', label: 'AI Solutions' };
            case 'saas': return { bg: 'bg-pink-50 dark:bg-pink-950/40', text: 'text-pink-700 dark:text-pink-300', border: 'border-pink-200 dark:border-pink-900/50', label: 'SaaS Platform' };
            case 'laravel': return { bg: 'bg-rose-50 dark:bg-rose-950/40', text: 'text-rose-700 dark:text-rose-300', border: 'border-rose-200 dark:border-rose-900/50', label: 'Laravel' };
            case 'nextjs': return { bg: 'bg-slate-100 dark:bg-slate-800/60', text: 'text-slate-800 dark:text-slate-200', border: 'border-slate-200 dark:border-slate-700/50', label: 'Next.js' };
            case 'ecommerce': return { bg: 'bg-amber-50 dark:bg-amber-950/40', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-200 dark:border-amber-900/50', label: 'E-commerce' };
            case 'enterprise': return { bg: 'bg-violet-50 dark:bg-violet-950/40', text: 'text-violet-700 dark:text-violet-300', border: 'border-violet-200 dark:border-violet-900/50', label: 'Enterprise' };
            default: return { bg: 'bg-gray-50 dark:bg-gray-900/40', text: 'text-gray-700 dark:text-gray-300', border: 'border-gray-200 dark:border-gray-800', label: service || 'Other' };
        }
    };

    const handleDelete = (id) => {
        router.delete(`/leads/${id}`, {
            onSuccess: () => setDeleteLeadId(null),
        });
    };

    // Calculate dynamic percentages for service distribution sidebar
    const serviceDistributionStats = useMemo(() => {
        const dist = stats.serviceDistribution || {};
        const total = Object.values(dist).reduce((acc, curr) => acc + curr, 0) || 1;
        
        return Object.entries(dist)
            .map(([service, count]) => {
                const info = getServiceBadgeProps(service);
                return {
                    service,
                    count,
                    label: info.label,
                    percentage: Math.round((count / total) * 100)
                };
            })
            .sort((a, b) => b.count - a.count);
    }, [stats.serviceDistribution]);

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h2 className="text-xl font-bold leading-tight text-gray-800 dark:text-gray-200">
                        NexaBuild CRM Dashboard
                    </h2>
                    <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/10 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
                        Active Database Backend
                    </span>
                </div>
            }
        >
            <Head title="NexaBuild Leads CRM" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                        {/* Total Leads */}
                        <div className="relative overflow-hidden bg-white shadow-sm border border-gray-100 sm:rounded-2xl dark:bg-gray-800 dark:border-gray-700/60 p-6 flex items-center">
                            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-500 dark:text-blue-300 mr-5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.97 5.97 0 0 0-.75-2.985m-.001-10.435A4.5 4.5 0 0 1 18 12.5a4.5 4.5 0 0 1-1.701 3.5m0-7.072a4.49 4.49 0 0 0-3.32-3.19M3.75 18.72a9.094 9.094 0 0 1 3.741-.479 3 3 0 0 1 4.682-2.72m-.94 3.198.002.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 2 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 2 6 18.719m0 0a5.97 5.97 0 0 1 .75-2.985m0-10.435A4.5 4.5 0 0 2 6 12.5a4.5 4.5 0 0 2 1.7 3.5m-1.7-10.5a4.49 4.49 0 0 1 3.32-3.19m0 0a4.5 4.5 0 0 1 3.32 3.19m0 0a4.5 4.5 0 0 1-3.32 3.19m-3.32-3.19a4.5 4.5 0 0 0 3.32 3.19" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Leads</div>
                                <div className="text-3xl font-extrabold text-gray-800 dark:text-gray-100 mt-1">{stats.totalLeads || 0}</div>
                            </div>
                        </div>

                        {/* Recent Leads */}
                        <div className="relative overflow-hidden bg-white shadow-sm border border-gray-100 sm:rounded-2xl dark:bg-gray-800 dark:border-gray-700/60 p-6 flex items-center">
                            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 dark:text-emerald-300 mr-5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider">New Leads (Last 7 Days)</div>
                                <div className="text-3xl font-extrabold text-gray-800 dark:text-gray-100 mt-1">{stats.leadsThisWeek || 0}</div>
                            </div>
                        </div>

                        {/* Average Team Size */}
                        <div className="relative overflow-hidden bg-white shadow-sm border border-gray-100 sm:rounded-2xl dark:bg-gray-800 dark:border-gray-700/60 p-6 flex items-center">
                            <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-500 dark:text-purple-300 mr-5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 16.25h1.5m3 0H15" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider">Avg. Client Team Size</div>
                                <div className="text-3xl font-extrabold text-gray-800 dark:text-gray-100 mt-1">{stats.avgTeamSize || 'N/A'} {stats.avgTeamSize ? 'staff' : ''}</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
                        {/* Leads List Section */}
                        <div className="lg:col-span-2 flex flex-col gap-6">
                            <div className="overflow-hidden bg-white shadow-sm border border-gray-100 sm:rounded-2xl dark:bg-gray-800 dark:border-gray-700/60 p-6">
                                
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 border-b border-gray-100 dark:border-gray-700/60 pb-5">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Submitted Leads</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Manage and view recent project inquiries from your website.</p>
                                    </div>
                                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                                        Showing {filteredLeads.length} of {leads.length} leads
                                    </span>
                                </div>

                                {/* Filters Row */}
                                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                    <div className="relative flex-1">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.603 10.602Z" />
                                            </svg>
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="Search by name, email, company..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100 dark:placeholder-gray-500"
                                        />
                                    </div>
                                    <div className="w-full sm:w-48">
                                        <select
                                            value={selectedService}
                                            onChange={(e) => setSelectedService(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
                                        >
                                            {services.map((service) => (
                                                <option key={service.value} value={service.value}>
                                                    {service.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Leads Table */}
                                <div className="relative overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-700/60">
                                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                                        <thead className="text-xs text-gray-700 uppercase bg-gray-50/70 border-b border-gray-100 dark:bg-gray-900/50 dark:text-gray-400 dark:border-gray-700/60">
                                            <tr>
                                                <th scope="col" className="px-6 py-4 font-semibold">Lead Details</th>
                                                <th scope="col" className="px-6 py-4 font-semibold">Service</th>
                                                <th scope="col" className="px-6 py-4 font-semibold">Size</th>
                                                <th scope="col" className="px-6 py-4 font-semibold">Date</th>
                                                <th scope="col" className="px-6 py-4 font-semibold text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                                            {filteredLeads.length > 0 ? (
                                                filteredLeads.map((lead) => {
                                                    const badge = getServiceBadgeProps(lead.service);
                                                    return (
                                                        <tr key={lead.id} className="bg-white hover:bg-gray-50/50 dark:bg-gray-800 dark:hover:bg-gray-700/30 transition-colors">
                                                            <td className="px-6 py-4">
                                                                <div className="font-semibold text-gray-950 dark:text-white">{lead.name}</div>
                                                                <div className="text-xs text-gray-400 dark:text-gray-400 mt-0.5">{lead.email}</div>
                                                                {lead.company && (
                                                                    <div className="inline-flex items-center text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                                                                        💼 {lead.company}
                                                                    </div>
                                                                )}
                                                            </td>
                                                            <td className="px-6 py-4">
                                                                <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold border ${badge.bg} ${badge.text} ${badge.border}`}>
                                                                    {badge.label}
                                                                </span>
                                                            </td>
                                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300 font-medium">
                                                                {lead.employees ? `${lead.employees} staff` : 'N/A'}
                                                            </td>
                                                            <td className="px-6 py-4 text-xs text-gray-400 dark:text-gray-400">
                                                                {new Date(lead.created_at || lead.createdAt).toLocaleDateString(undefined, {
                                                                    month: 'short',
                                                                    day: 'numeric',
                                                                    year: 'numeric'
                                                                })}
                                                            </td>
                                                            <td className="px-6 py-4 text-right">
                                                                <div className="flex items-center justify-end gap-2">
                                                                    <button
                                                                        onClick={() => setViewLead(lead)}
                                                                        className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50 dark:border-gray-700 dark:text-gray-400 dark:hover:text-emerald-400 dark:hover:border-emerald-950 dark:hover:bg-emerald-950/30 transition-all"
                                                                        title="View Message"
                                                                    >
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                                                        </svg>
                                                                    </button>
                                                                    <button
                                                                        onClick={() => setDeleteLeadId(lead.id)}
                                                                        className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 dark:border-gray-700 dark:text-gray-400 dark:hover:text-rose-400 dark:hover:border-rose-950 dark:hover:bg-rose-950/30 transition-all"
                                                                        title="Delete Lead"
                                                                    >
                                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                                                        </svg>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-400 dark:text-gray-500">
                                                        <div className="flex flex-col items-center justify-center gap-3">
                                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8 text-gray-300 dark:text-gray-600">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                                                            </svg>
                                                            <span>No leads found matching your search.</span>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar: Service Distribution & Activity */}
                        <div className="flex flex-col gap-6">
                            
                            {/* Service Interest Distribution */}
                            <div className="overflow-hidden bg-white shadow-sm border border-gray-100 sm:rounded-2xl dark:bg-gray-800 dark:border-gray-700/60 p-6">
                                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 border-b border-gray-100 dark:border-gray-700/60 pb-4 mb-4">
                                    Service Interest
                                </h3>
                                <div className="space-y-4">
                                    {serviceDistributionStats.length > 0 ? (
                                        serviceDistributionStats.map((item) => {
                                            const badge = getServiceBadgeProps(item.service);
                                            return (
                                                <div key={item.service} className="space-y-1.5">
                                                    <div className="flex items-center justify-between text-xs font-semibold">
                                                        <span className={`px-2 py-0.5 rounded border ${badge.bg} ${badge.text} ${badge.border}`}>
                                                            {item.label}
                                                        </span>
                                                        <span className="text-gray-500 dark:text-gray-400">
                                                            {item.count} {item.count === 1 ? 'lead' : 'leads'} ({item.percentage}%)
                                                        </span>
                                                    </div>
                                                    <div className="w-full bg-gray-100 dark:bg-gray-900 rounded-full h-2 overflow-hidden">
                                                        <div 
                                                            className="bg-emerald-500 dark:bg-emerald-400 h-2 rounded-full transition-all duration-500" 
                                                            style={{ width: `${item.percentage}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })
                                    ) : (
                                        <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6">
                                            No lead service distribution data available.
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Contact Info Quick Glance */}
                            <div className="overflow-hidden bg-white shadow-sm border border-gray-100 sm:rounded-2xl dark:bg-gray-800 dark:border-gray-700/60 p-6">
                                <h3 className="text-base font-bold text-gray-800 dark:text-gray-100 mb-3">
                                    Need Help?
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                                    Ensure your front-end project points to this server. Submissions will automatically log in the database and display on this panel.
                                </p>
                                <div className="rounded-xl bg-gray-50 border border-gray-100 dark:bg-gray-900 dark:border-gray-800 p-4">
                                    <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Backend API Host</div>
                                    <code className="block text-xs text-emerald-600 dark:text-emerald-400 font-mono mt-1 select-all">
                                        http://localhost:8080
                                    </code>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* View Details Modal */}
            {viewLead && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
                    <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200">
                        {/* Header */}
                        <div className="flex items-start justify-between p-6 border-b border-gray-100 dark:border-gray-700">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                    Inquiry from {viewLead.name}
                                </h3>
                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                    Submitted on {new Date(viewLead.created_at || viewLead.createdAt).toLocaleString()}
                                </p>
                            </div>
                            <button
                                onClick={() => setViewLead(null)}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700/60 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="size-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        {/* Body */}
                        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Email Address</div>
                                    <a href={`mailto:${viewLead.email}`} className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline break-all">
                                        {viewLead.email}
                                    </a>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Phone Number</div>
                                    <a href={viewLead.phone ? `tel:${viewLead.phone}` : '#'} className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                        {viewLead.phone || 'Not provided'}
                                    </a>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Company Name</div>
                                    <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                                        {viewLead.company || 'Not provided'}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Team Size</div>
                                    <div className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                        {viewLead.employees ? `${viewLead.employees} employees` : 'Not provided'}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2 border-t border-gray-100 dark:border-gray-700 pt-4">
                                <div className="flex items-center justify-between">
                                    <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Service Requested</div>
                                    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold border ${getServiceBadgeProps(viewLead.service).bg} ${getServiceBadgeProps(viewLead.service).text} ${getServiceBadgeProps(viewLead.service).border}`}>
                                        {getServiceBadgeProps(viewLead.service).label}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2 border-t border-gray-100 dark:border-gray-700 pt-4">
                                <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Message Details</div>
                                <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                                    {viewLead.message || (
                                        <span className="italic text-gray-400 dark:text-gray-500">No message left by inquirer.</span>
                                    )}
                                </div>
                            </div>
                        </div>
                        {/* Footer */}
                        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/10">
                            <button
                                onClick={() => setViewLead(null)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition-colors"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    setDeleteLeadId(viewLead.id);
                                    setViewLead(null);
                                }}
                                className="px-4 py-2 text-sm font-medium text-white bg-rose-600 rounded-xl hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500/20 transition-colors"
                            >
                                Delete Inquiry
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Custom Delete Confirmation Dialog */}
            {deleteLeadId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
                    <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl dark:bg-gray-800 border border-gray-100 dark:border-gray-700 overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200 p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2.5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                </svg>
                            </div>
                            <div className="space-y-1.5">
                                <h3 className="text-base font-bold text-gray-900 dark:text-white">Delete Lead Submission</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                    Are you sure you want to permanently delete this lead? This action cannot be undone and the record will be removed from your database.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center justify-end gap-3 mt-6 border-t border-gray-100 dark:border-gray-700/60 pt-4">
                            <button
                                onClick={() => setDeleteLeadId(null)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDelete(deleteLeadId)}
                                className="px-4 py-2 text-sm font-medium text-white bg-rose-600 rounded-xl hover:bg-rose-700 transition-colors"
                            >
                                Delete Record
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
