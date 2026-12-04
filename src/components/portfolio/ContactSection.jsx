import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, MessageCircle, Star, CheckCircle } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { base44 } from "@/api/base44Client";

const Lead = base44.entities.Lead;

const contactInfo = [
    {
        icon: Mail,
        title: 'Email',
        value: 'anichforscale@gmail.com',
        link: 'mailto:anichforscale@gmail.com',
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10'
    },
    {
        icon: Phone,
        title: 'Phone',
        value: '+8801707309214',
        link: 'tel:+8801707309214',
        color: 'text-green-500',
        bgColor: 'bg-green-500/10'
    },
    {
        icon: MessageCircle,
        title: 'WhatsApp',
        value: 'Message on WhatsApp',
        link: 'https://wa.me/8801707309214',
        color: 'text-emerald-500',
        bgColor: 'bg-emerald-500/10'
    },
    {
        icon: Star,
        title: 'Client Satisfaction',
        value: '95%+',
        color: 'text-amber-500',
        bgColor: 'bg-amber-500/10'
    }
];

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        await Lead.create({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: formData.message,
            status: 'new'
        });

        setLoading(false);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    };

    return (
        <section id="contact" className="py-16 sm:py-24 bg-slate-50">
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
                        Contact
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
                        Let's Talk About Your Project
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Get in touch for a free consultation. I'll help you build the best digital marketing strategy for your business.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-10 sm:gap-12">
                    {/* Left - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">
                            Get In Touch Directly
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            {contactInfo.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-all">
                                        <CardContent className="p-4 sm:p-5">
                                            {item.link ? (
                                                <a
                                                    href={item.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-start gap-3 sm:gap-4 group"
                                                >
                                                    <div className={`w-11 h-11 ${item.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                                                        <item.icon className={`w-5 h-5 ${item.color}`} />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="text-sm text-slate-500 mb-1">{item.title}</div>
                                                        <div className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors text-sm break-all">
                                                            {item.value}
                                                        </div>
                                                    </div>
                                                </a>
                                            ) : (
                                                <div className="flex items-start gap-3 sm:gap-4">
                                                    <div className={`w-11 h-11 ${item.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                                                        <item.icon className={`w-5 h-5 ${item.color}`} />
                                                    </div>
                                                    <div>
                                                        <div className="text-sm text-slate-500 mb-1">{item.title}</div>
                                                        <div className="font-semibold text-slate-900 text-sm">{item.value}</div>
                                                    </div>
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right - Contact Form + Social */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-6"
                    >
                        <Card className="bg-white border-0 shadow-xl">
                            <CardContent className="p-6 sm:p-8">
                                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                                    Send a Message
                                </h3>

                                {submitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center py-12 text-center"
                                    >
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                            <CheckCircle className="w-8 h-8 text-green-500" />
                                        </div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Thank You!</h4>
                                        <p className="text-slate-600">
                                            Your message has been sent to anichforscale@gmail.com. I'll get back to you shortly!
                                        </p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Name *</Label>
                                                <Input
                                                    id="name"
                                                    placeholder="Your Name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                                    required
                                                    className="h-12"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email *</Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    placeholder="your@email.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                    required
                                                    className="h-12"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Phone Number</Label>
                                                <Input
                                                    id="phone"
                                                    placeholder="+880 1XXX-XXXXXX"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                                    className="h-12"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="service">Service</Label>
                                                <select
                                                    id="service"
                                                    value={formData.service}
                                                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                                                    className="w-full h-12 px-3 rounded-md border border-input bg-background"
                                                >
                                                    <option value="">Select a Service</option>
                                                    <option value="Google Ads">Google Ads</option>
                                                    <option value="Facebook Ads">Facebook Ads</option>
                                                    <option value="SEO">SEO</option>
                                                    <option value="Conversion Tracking">Conversion Tracking</option>
                                                    <option value="Full Service">Full Service</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message *</Label>
                                            <Textarea
                                                id="message"
                                                placeholder="Tell me about your project..."
                                                value={formData.message}
                                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                                                required
                                                className="min-h-[120px]"
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            size="lg"
                                            disabled={loading}
                                            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white h-12"
                                        >
                                            <Send className="w-5 h-5 mr-2" />
                                            {loading ? 'Sending...' : 'Send Message'}
                                        </Button>
                                    </form>
                                )}
                            </CardContent>
                        </Card>

                        {/* Social Links - below form */}
                        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl p-6 sm:p-8 text-white">
                            <h4 className="text-xl font-bold mb-3">Follow Me on Social Media</h4>
                            <p className="text-indigo-100 mb-5 text-sm sm:text-base">
                                Follow for digital marketing tips, strategies & updates.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {[
                                    { name: 'Facebook', url: '#' },
                                    { name: 'LinkedIn', url: '#' },
                                    { name: 'YouTube', url: '#' }
                                ].map((social, idx) => (
                                    <a
                                        key={idx}
                                        href={social.url}
                                        className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
                                    >
                                        {social.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
