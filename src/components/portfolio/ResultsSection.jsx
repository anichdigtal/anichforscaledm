import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, MousePointerClick, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const results = [
    {
        icon: TrendingUp,
        value: '350%',
        label: 'Average ROAS',
        description: 'Return on Ad Spend',
        color: 'text-green-500',
        bgColor: 'bg-green-500/10'
    },
    {
        icon: Users,
        value: '2.5M+',
        label: 'People Reached',
        description: 'Monthly Impressions',
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10'
    },
    {
        icon: DollarSign,
        value: '$50M+',
        label: 'Revenue Generated',
        description: 'For Clients',
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10'
    },
    {
        icon: MousePointerClick,
        value: '15%',
        label: 'Avg. CTR',
        description: 'Click Through Rate',
        color: 'text-purple-500',
        bgColor: 'bg-purple-500/10'
    }
];

const caseStudies = [
    {
        title: 'E-commerce Brand',
        industry: 'Fashion',
        result: '+280% Sales',
        description: 'Scaled sales by 280% in 3 months using Facebook & Google Ads with precise targeting.',
        metrics: ['ROAS 4.5x', 'CPA -45%', 'CTR 12%']
    },
    {
        title: 'Local Restaurant',
        industry: 'Food & Beverage',
        result: '+150% Orders',
        description: 'Increased orders by 150% through Local SEO & Facebook Ads campaign.',
        metrics: ['Local Ranking #1', '500+ Reviews', '3x Bookings']
    },
    {
        title: 'Tech Startup',
        industry: 'SaaS',
        result: '+400% Leads',
        description: 'Delivered exceptional results with a B2B Lead Generation campaign.',
        metrics: ['CPL -60%', 'Conversion 8%', 'Quality Score 9']
    }
];

export default function ResultsSection() {
    return (
        <section id="results" className="py-16 sm:py-24 bg-gradient-to-b from-slate-900 to-slate-800">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-full text-sm font-medium mb-4">
                        My Results
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Proven Results
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Numbers speak louder than words. Here's a glimpse of what I've achieved for my clients.
                    </p>
                </motion.div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20">
                    {results.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                                <CardContent className="p-4 sm:p-6 text-center">
                                    <div className={`w-12 h-12 sm:w-14 sm:h-14 ${item.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4`}>
                                        <item.icon className={`w-6 h-6 sm:w-7 sm:h-7 ${item.color}`} />
                                    </div>
                                    <div className="text-2xl sm:text-4xl font-bold text-white mb-1">{item.value}</div>
                                    <div className="text-slate-300 font-medium text-sm sm:text-base mb-1">{item.label}</div>
                                    <div className="text-xs sm:text-sm text-slate-500">{item.description}</div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
                
                {/* Case Studies */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h3 className="text-2xl font-bold text-white text-center mb-10">
                        Case Studies
                    </h3>
                    
                    <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                        {caseStudies.map((study, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="group"
                            >
                                <Card className="h-full bg-gradient-to-br from-white/10 to-white/5 border-white/10 hover:border-blue-500/50 transition-all duration-300">
                                    <CardContent className="p-5 sm:p-6">
                                        <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium mb-4">
                                            {study.industry}
                                        </span>
                                        <h4 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
                                            {study.title}
                                            <ArrowUpRight className="w-5 h-5 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </h4>
                                        <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-3">
                                            {study.result}
                                        </div>
                                        <p className="text-slate-400 text-sm mb-4">{study.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {study.metrics.map((metric, idx) => (
                                                <span key={idx} className="px-2 py-1 bg-white/5 text-slate-300 rounded text-xs">
                                                    {metric}
                                                </span>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
