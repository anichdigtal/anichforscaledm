import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import { Button } from "@/components/ui/button";
import OrbitingLogos from './OrbitingLogos';

const PROFILE_IMAGE = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a137be09224163bfc5a155/4b2cce8ba_wmremove-transformed.png";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Background dots */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.15) 2px, transparent 0)`,
                    backgroundSize: '50px 50px'
                }} />
            </div>
            <div className="absolute top-20 left-10 w-48 md:w-72 h-48 md:h-72 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-64 md:w-96 h-64 md:h-96 bg-indigo-500/20 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 sm:px-6 pt-20 pb-16 relative z-10">

                {/* Mobile: stack vertically; Desktop: side by side */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12">

                    {/* Profile image — top on mobile, right on desktop */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] flex items-center justify-center order-1 lg:order-2 flex-shrink-0"
                    >
                        <OrbitingLogos profileImage={PROFILE_IMAGE} />
                    </motion.div>

                    {/* Text content — below image on mobile, left on desktop */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center lg:text-left order-2 lg:order-1 max-w-xl w-full"
                    >
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium mb-6"
                        >
                            ✨ Digital Marketing Expert
                        </motion.span>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight"
                        >
                            Your Business's
                            <span className="block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                Digital Growth Partner
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-base md:text-lg text-slate-300 mb-8 mx-auto lg:mx-0"
                        >
                            Specialist in Google Ads, Facebook Ads, SEO & Conversion Tracking.
                            I help businesses scale and achieve measurable digital success.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <Button
                                size="lg"
                                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-blue-500/25"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <Mail className="w-5 h-5 mr-2" />
                                Get In Touch
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-6 text-lg rounded-full"
                                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                View Services
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap justify-center lg:justify-start gap-8 mt-12"
                        >
                            {[
                                { value: '5+', label: 'Years Experience' },
                                { value: '100+', label: 'Happy Clients' },
                                { value: '200+', label: 'Successful Projects' },
                            ].map((stat, index) => (
                                <div key={index} className="text-center lg:text-left">
                                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                                    <div className="text-sm text-slate-400">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Down */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex flex-col items-center text-slate-400 cursor-pointer"
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <span className="text-sm mb-2">Scroll Down</span>
                    <ArrowDown className="w-5 h-5" />
                </motion.div>
            </motion.div>
        </section>
    );
}
