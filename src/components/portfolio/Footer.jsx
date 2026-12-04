import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 py-8">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-slate-400 text-sm">
                        © {new Date().getFullYear()} All Rights Reserved · anichforscale@gmail.com
                    </div>
                    <div className="flex items-center gap-1 text-slate-400 text-sm">
                        <span>Made with</span>
                        <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                        <span>in Bangladesh</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
