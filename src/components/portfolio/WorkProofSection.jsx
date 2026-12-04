import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, TrendingUp } from 'lucide-react';

const proofs = [
    {
        url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a137be09224163bfc5a155/6ab041919_Screenshot_2.png",
        title: "Google Ads Campaign",
        stats: "11K Clicks · 790% ROAS · $8.44K Spend",
        description: "High-performing campaign delivering exceptional return on ad spend with low CPC of $0.77."
    },
    {
        url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a137be09224163bfc5a155/7ac6a3c42_WhatsAppImage2025-10-30at101754PM1.jpg",
        title: "Conversion Tracking",
        stats: "11K Clicks · 1.19K Conversions · $7.09 CPA",
        description: "Optimized conversion funnel achieving 1,190+ conversions with a highly competitive cost per acquisition."
    },
    {
        url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a137be09224163bfc5a155/5b1a650de_WhatsAppImage2025-10-30at101755PM.jpg",
        title: "30-Day Performance",
        stats: "1.51K Clicks · 791 Conversions · $1.94 CPA",
        description: "Exceptional 30-day results with nearly 1:1 click-to-conversion ratio and ultra-low cost per conversion."
    },
    {
        url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a137be09224163bfc5a155/02d565ead_WhatsAppImage2025-10-30at101757PM2.jpg",
        title: "Large Scale Campaign",
        stats: "454K Clicks · 24M Impressions · 5,476% ROAS",
        description: "Massive scale campaign generating 24 million impressions with a phenomenal 5,476% return on ad spend."
    },
    {
        url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a137be09224163bfc5a155/fcd8e2037_WhatsAppImage2025-10-30at101757PM.jpg",
        title: "Long-Term Results",
        stats: "1.78M Clicks · 127M Impressions · 8,190% ROAS",
        description: "3-year campaign overview with 127M impressions and an industry-leading 8,190% ROAS on $1.16M spend."
    },
    {
        url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a137be09224163bfc5a155/a2fb518f3_WhatsAppImage2025-11-11at74518PM.jpg",
        title: "Multi-Campaign Management",
        stats: "7.65% Conv. Rate · $0.43 CPC · 723 Phone Leads",
        description: "Managing 233 campaigns simultaneously with a 7.65% conversion rate and generating 723 phone call leads."
    }
];

export default function WorkProofSection() {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section id="work-proof" className="py-16 sm:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium mb-4">
                        Work Proof
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Real Results, Real Campaigns
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Verified screenshots from live Google Ads accounts — no estimates, just real data proving consistent ROI.
                    </p>
                </motion.div>

                {/* Image Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {proofs.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-slate-50 border border-slate-100"
                            onClick={() => setSelectedImage(item)}
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden h-48 sm:h-52 bg-slate-100">
                                <img
                                    src={item.url}
                                    alt={item.title}
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/30 transition-all duration-300 flex items-center justify-center">
                                    <ZoomIn className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100" />
                                </div>
                            </div>

                            {/* Caption */}
                            <div className="p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <TrendingUp className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                                    <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                                </div>
                                <p className="text-xs font-semibold text-indigo-600 mb-1">{item.stats}</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="relative max-w-5xl w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
                            >
                                <X className="w-8 h-8" />
                            </button>
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.title}
                                className="w-full rounded-xl shadow-2xl"
                            />
                            <div className="mt-4 text-center">
                                <p className="text-white font-bold text-lg">{selectedImage.title}</p>
                                <p className="text-indigo-300 text-sm mt-1">{selectedImage.stats}</p>
                                <p className="text-gray-400 text-sm mt-1">{selectedImage.description}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
