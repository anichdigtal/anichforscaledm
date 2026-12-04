import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, BarChart3, Search, MousePointerClick, Megaphone } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const services = [
    {
        icon: Target,
        title: 'Google Ads',
        description: 'Search, Display, Shopping & YouTube Ads campaign creation and management. Reach the right customers through targeted advertising.',
        iconColor: '#3b82f6',
        bgColor: 'bg-blue-500/10',
        features: ['Search Ads', 'Display Ads', 'Shopping Ads', 'YouTube Ads']
    },
    {
        icon: Megaphone,
        title: 'Facebook & Instagram Ads',
        description: 'Effective ad campaigns on the Meta Ads platform. From brand awareness to conversions — I help you hit every goal.',
        iconColor: '#6366f1',
        bgColor: 'bg-indigo-500/10',
        features: ['Lead Generation', 'E-commerce Ads', 'Retargeting', 'Lookalike Audience']
    },
    {
        icon: MousePointerClick,
        title: 'Conversion Tracking',
        description: 'Google Ads, Facebook Pixel & Google Analytics (GA4) setup. Track every conversion and measure your ROI accurately.',
        iconColor: '#10b981',
        bgColor: 'bg-emerald-500/10',
        features: ['Google Tag Manager', 'Facebook Pixel', 'GA4 Setup', 'Event Tracking']
    },
    {
        icon: Search,
        title: 'SEO',
        description: 'Grow your organic search rankings. On-page, Off-page & Technical SEO to bring your website to the top of Google.',
        iconColor: '#f97316',
        bgColor: 'bg-orange-500/10',
        features: ['Keyword Research', 'On-Page SEO', 'Link Building', 'Technical SEO']
    },
    {
        icon: BarChart3,
        title: 'Analytics & Reporting',
        description: 'Detailed performance reports and data analysis. Understand the ROI of your marketing investment clearly.',
        iconColor: '#ec4899',
        bgColor: 'bg-pink-500/10',
        features: ['Monthly Reports', 'ROI Analysis', 'Competitor Analysis', 'Growth Strategy']
    },
    {
        icon: TrendingUp,
        title: 'Growth Strategy',
        description: 'Full digital marketing strategy development. Custom plans tailored to your business goals.',
        iconColor: '#8b5cf6',
        bgColor: 'bg-violet-500/10',
        features: ['Market Research', 'Funnel Optimization', 'Budget Planning', 'Scaling Strategy']
    }
];

export default function ServicesSection() {
    return (
        <section id="services" className="py-16 sm:py-24 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
                        Services
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        What I Offer
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Professional digital marketing services to grow your online presence and increase sales.
                    </p>
                </motion.div>
                
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="h-full bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                                <CardContent className="p-6 sm:p-8">
                                    <div className={`w-14 h-14 rounded-2xl ${service.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                        <service.icon className="w-7 h-7" style={{ color: service.iconColor }} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                                    <p className="text-slate-600 mb-6 leading-relaxed text-sm sm:text-base">{service.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {service.features.map((feature, idx) => (
                                            <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">
                                                {feature}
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
