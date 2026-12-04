import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Briefcase } from 'lucide-react';

const achievements = [
    'Google Ads Certified Professional',
    'Meta Blueprint Certified',
    'Google Analytics (GA4) Certified',
    '5+ Years of Experience',
    '100+ Successful Campaigns',
    'ROI Focused Approach'
];

const timeline = [
    {
        year: '2026',
        title: 'Senior Digital Marketing Expert',
        description: 'Working with major brands & leading campaign strategy'
    },
    {
        year: '2023',
        title: 'Freelance Consultant',
        description: 'Started working independently with global clients'
    },
    {
        year: '2021',
        title: 'Digital Marketing Specialist',
        description: 'Joined a full-time position at a digital agency'
    },
    {
        year: '2020',
        title: 'Career Start',
        description: 'Began the digital marketing journey'
    }
];

const skills = [
    { name: 'Google Ads', level: 95 },
    { name: 'Facebook & Instagram Ads', level: 92 },
    { name: 'SEO', level: 88 },
    { name: 'Google Analytics (GA4)', level: 90 },
    { name: 'Conversion Tracking (GTM)', level: 93 },
    { name: 'Email Marketing', level: 80 },
];

export default function AboutSection() {
    return (
        <section id="about" className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium mb-4">
                            About Me
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                            Your Business's Digital Growth
                            <span className="block text-indigo-600">Is My Passion</span>
                        </h2>
                        
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            I'm an experienced Digital Marketing Expert with 5+ years of helping businesses 
                            and brands achieve their online goals with data-driven strategies.
                        </p>
                        
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            My expertise in Google Ads, Facebook Ads, SEO, and Analytics allows me to craft 
                            the right strategy for your business. I believe in a data-driven approach and 
                            always aim to maximize ROI on every campaign.
                        </p>
                        
                        {/* Achievements */}
                        <div className="grid sm:grid-cols-2 gap-3 mb-8">
                            {achievements.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 text-sm">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                        
                        {/* Certifications */}
                        <div className="flex flex-wrap gap-3 items-center">
                            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                                <img src="https://www.gstatic.com/images/branding/product/2x/ads_48dp.png" className="w-5 h-5 object-contain" alt="Google" />
                                <span className="text-sm font-medium text-green-800">Google Certified</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 border border-orange-200 rounded-lg">
                                <div className="w-5 h-5 bg-[#E37400] rounded flex items-center justify-center">
                                    <span className="text-white font-bold text-[8px]">GA4</span>
                                </div>
                                <span className="text-sm font-medium text-orange-800">GA4 Certified</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
                                <Award className="w-5 h-5 text-blue-600" />
                                <span className="text-sm font-medium text-blue-800">Meta Certified</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-200 rounded-lg">
                                <div className="w-5 h-5 bg-[#4285F4] rounded flex items-center justify-center">
                                    <span className="text-white font-bold text-[8px]">GTM</span>
                                </div>
                                <span className="text-sm font-medium text-indigo-800">GTM Expert</span>
                            </div>
                        </div>
                    </motion.div>
                    
                    {/* Right - Timeline */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-6 sm:p-10">
                            <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <Briefcase className="w-6 h-6 text-indigo-600" />
                                My Journey
                            </h3>
                            
                            <div className="space-y-6">
                                {timeline.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.15 }}
                                        className="relative pl-8 border-l-2 border-indigo-200 pb-6 last:pb-0"
                                    >
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white" />
                                        <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-2">
                                            {item.year}
                                        </span>
                                        <h4 className="text-lg font-semibold text-slate-900 mb-1">
                                            {item.title}
                                        </h4>
                                        <p className="text-slate-600 text-sm">
                                            {item.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
