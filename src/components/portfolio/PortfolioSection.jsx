import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const categories = ['All', 'Google Ads', 'Facebook Ads', 'SEO', 'Conversion Tracking'];

const portfolioItems = [
    {
        title: 'E-Commerce Fashion Store',
        category: 'Google Ads',
        result: 'ROAS 5.2x',
        description: 'Managed $30K/month Google Shopping & Search campaigns for a fashion brand, achieving 5.2x ROAS.',
        tags: ['Google Ads', 'Shopping Ads', 'Retargeting'],
        color: 'from-blue-500 to-cyan-500',
        bgColor: 'bg-blue-500/10',
        metrics: ['+320% Revenue', 'CPA -38%', '5.2x ROAS']
    },
    {
        title: 'Real Estate Lead Gen',
        category: 'Facebook Ads',
        result: '400+ Leads/Month',
        description: 'Built a lead generation funnel for a real estate developer, generating 400+ qualified leads per month.',
        tags: ['Facebook Ads', 'Lead Gen', 'Retargeting'],
        color: 'from-indigo-500 to-purple-500',
        bgColor: 'bg-indigo-500/10',
        metrics: ['400+ Leads/mo', 'CPL $3.2', 'CTR 8.5%']
    },
    {
        title: 'Healthcare Clinic SEO',
        category: 'SEO',
        result: '#1 Google Ranking',
        description: 'Ranked a healthcare clinic #1 on Google for 20+ high-intent keywords within 6 months.',
        tags: ['SEO', 'Local SEO', 'Content'],
        color: 'from-green-500 to-emerald-500',
        bgColor: 'bg-green-500/10',
        metrics: ['#1 Ranking', '+250% Traffic', '20+ Keywords']
    },
    {
        title: 'SaaS Product Launch',
        category: 'Conversion Tracking',
        result: '92% Tracking Accuracy',
        description: 'Implemented full GA4 + GTM setup with custom event tracking for a SaaS product launch.',
        tags: ['GA4', 'GTM', 'Event Tracking'],
        color: 'from-orange-500 to-amber-500',
        bgColor: 'bg-orange-500/10',
        metrics: ['Full GA4 Setup', 'GTM Config', '92% Accuracy']
    },
    {
        title: 'Restaurant Chain',
        category: 'Facebook Ads',
        result: '+180% Footfall',
        description: 'Drove 180% more footfall with hyper-local Facebook & Instagram Ads targeting nearby users.',
        tags: ['Facebook Ads', 'Local Ads', 'Instagram'],
        color: 'from-pink-500 to-rose-500',
        bgColor: 'bg-pink-500/10',
        metrics: ['+180% Footfall', '3x Bookings', 'ROAS 6x']
    },
    {
        title: 'EdTech Platform',
        category: 'Google Ads',
        result: '-55% CPA',
        description: 'Reduced cost per acquisition by 55% through strategic Google Ads optimization for an online education platform.',
        tags: ['Google Ads', 'Display', 'YouTube Ads'],
        color: 'from-violet-500 to-purple-500',
        bgColor: 'bg-violet-500/10',
        metrics: ['CPA -55%', '+200% Signups', 'Quality Score 9']
    }
];

export default function PortfolioSection() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filtered = activeFilter === 'All'
        ? portfolioItems
        : portfolioItems.filter(p => p.category === activeFilter);

    return (
        <section id="portfolio" className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
                        Portfolio
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        My Work
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        A selection of campaigns and projects that delivered real, measurable results.
                    </p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
                    {categories.map((cat) => (
                        <Button
                            key={cat}
                            variant={activeFilter === cat ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setActiveFilter(cat)}
                            className={activeFilter === cat
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-4'
                                : 'rounded-full px-4 text-slate-600 border-slate-300 hover:border-indigo-400 hover:text-indigo-600'
                            }
                        >
                            {cat}
                        </Button>
                    ))}
                </div>

                {/* Portfolio Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {filtered.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <Card className="h-full bg-white border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                                {/* Top Color Bar */}
                                <div className={`h-2 bg-gradient-to-r ${item.color}`} />
                                <CardContent className="p-5 sm:p-6">
                                    {/* Category */}
                                    <span className={`inline-block px-3 py-1 ${item.bgColor} rounded-full text-xs font-semibold mb-3`}
                                        style={{ color: item.color.includes('blue') ? '#3b82f6' : item.color.includes('indigo') ? '#6366f1' : item.color.includes('green') ? '#10b981' : item.color.includes('orange') ? '#f97316' : item.color.includes('pink') ? '#ec4899' : '#8b5cf6' }}
                                    >
                                        {item.category}
                                    </span>

                                    {/* Title + Icon */}
                                    <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center justify-between">
                                        {item.title}
                                        <ArrowUpRight className="w-5 h-5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </h3>

                                    {/* Big Result */}
                                    <div className={`text-2xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-3`}>
                                        {item.result}
                                    </div>

                                    <p className="text-slate-600 text-sm mb-4">{item.description}</p>

                                    {/* Metrics */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {item.metrics.map((m, i) => (
                                            <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                                                {m}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {item.tags.map((tag, i) => (
                                            <span key={i} className="px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-500 rounded text-xs">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
