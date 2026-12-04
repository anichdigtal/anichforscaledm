import React from 'react';
import { motion } from 'framer-motion';

const LOGOS = [
    { src: "https://media.base44.com/images/public/69a137be09224163bfc5a155/2f58480ab_image.png", alt: "Google Ads" },
    { src: "https://media.base44.com/images/public/69a137be09224163bfc5a155/ead1f00c5_image.png", alt: "Facebook Ads" },
    { src: "https://media.base44.com/images/public/69a137be09224163bfc5a155/23cff42dd_image.png", alt: "Google Analytics" },
    { src: "https://media.base44.com/images/public/69a137be09224163bfc5a155/f1761fc1f_image.png", alt: "Google Tag Manager" },
    { src: "https://media.base44.com/images/public/69a137be09224163bfc5a155/1d2f83fec_image.png", alt: "SEO" },
    { src: "https://media.base44.com/images/public/69a137be09224163bfc5a155/c845b0a4a_image.png", alt: "Instagram" },
    { src: "https://media.base44.com/images/public/69a137be09224163bfc5a155/7efbcb272_image.png", alt: "Analytics" }
];

export default function OrbitingLogos({ profileImage }) {
    const imageSize = 260;
    const orbitGap = 50;
    const logoSize = 46;
    const orbitR = imageSize / 2 + orbitGap;
    const containerSize = imageSize + (orbitGap + logoSize / 2) * 2 + 8;
    const cx = containerSize / 2;
    const cy = containerSize / 2;

    return (
        <div
            className="relative flex items-center justify-center mx-auto"
            style={{ width: '100%', maxWidth: containerSize, aspectRatio: '1 / 1' }}
        >
            {/* SVG dashed orbit ring */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox={`0 0 ${containerSize} ${containerSize}`}
                preserveAspectRatio="xMidYMid meet"
            >
                <circle
                    cx={cx}
                    cy={cy}
                    r={orbitR}
                    fill="none"
                    stroke="rgba(147, 197, 253, 0.3)"
                    strokeWidth="1.5"
                    strokeDasharray="8,5"
                />
            </svg>

            {/* Pulsing glow ring */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: `${((imageSize + 20) / containerSize) * 100}%`,
                    aspectRatio: '1 / 1',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'transparent',
                    boxShadow: '0 0 30px 10px rgba(99, 102, 241, 0.5)',
                }}
                animate={{ boxShadow: [
                    '0 0 20px 6px rgba(99, 102, 241, 0.4)',
                    '0 0 45px 18px rgba(99, 102, 241, 0.7)',
                    '0 0 20px 6px rgba(99, 102, 241, 0.4)',
                ]}}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Profile Image — fills circle fully, no gap */}
            <div
                className="absolute rounded-full overflow-hidden"
                style={{
                    width: `${(imageSize / containerSize) * 100}%`,
                    aspectRatio: '1 / 1',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    border: '3px solid rgba(99, 102, 241, 0.8)',
                }}
            >
                <img
                    src={profileImage}
                    alt="Profile"
                    style={{
                        width: '100%',
                        height: '115%',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                        display: 'block',
                        marginTop: '-5%',
                    }}
                />
            </div>

            {/* Orbiting logos */}
            <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
                {LOGOS.map((logo, i) => {
                    const angle = (360 / LOGOS.length) * i - 90;
                    const rad = (angle * Math.PI) / 180;
                    const x = cx + orbitR * Math.cos(rad);
                    const y = cy + orbitR * Math.sin(rad);
                    const pct = (logoSize / containerSize) * 100;

                    return (
                        <motion.div
                            key={logo.alt}
                            className="absolute"
                            style={{
                                left: `${((x - logoSize / 2) / containerSize) * 100}%`,
                                top: `${((y - logoSize / 2) / containerSize) * 100}%`,
                                width: `${pct}%`,
                                aspectRatio: '1 / 1',
                            }}
                            animate={{ rotate: -360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <div className="w-full h-full bg-white rounded-full shadow-xl flex items-center justify-center p-2">
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
}
