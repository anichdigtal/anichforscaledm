import React from 'react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
    const phoneNumber = "8801707309214";
    const message = "Hello! I need help with digital marketing services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full shadow-2xl flex items-center justify-center"
            style={{ boxShadow: '0 8px 32px rgba(37, 211, 102, 0.45)' }}
        >
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>

            {/* WhatsApp Icon SVG */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                fill="white"
                className="w-7 h-7"
            >
                <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.736 5.473 2.027 7.773L0 32l8.437-2.01A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 01-6.77-1.846l-.484-.288-5.01 1.194 1.222-4.876-.316-.5A13.236 13.236 0 012.667 16C2.667 8.637 8.637 2.667 16 2.667S29.333 8.637 29.333 16 23.363 29.333 16 29.333zm7.27-9.862c-.398-.2-2.355-1.162-2.72-1.295-.365-.133-.63-.2-.896.2-.266.398-1.03 1.295-1.263 1.56-.233.266-.465.3-.863.1-.398-.2-1.68-.619-3.2-1.974-1.183-1.054-1.982-2.355-2.214-2.753-.232-.398-.025-.613.175-.812.18-.178.398-.465.597-.697.2-.232.266-.398.4-.664.133-.266.066-.498-.033-.697-.1-.2-.896-2.16-1.228-2.957-.323-.775-.652-.67-.896-.682l-.764-.013c-.266 0-.697.1-1.063.498-.365.398-1.395 1.362-1.395 3.32 0 1.957 1.428 3.847 1.628 4.113.2.266 2.81 4.29 6.812 6.016.952.41 1.695.656 2.274.84.955.302 1.824.26 2.512.157.766-.113 2.355-.963 2.688-1.893.333-.93.333-1.728.233-1.893-.1-.166-.365-.266-.763-.465z"/>
            </svg>
        </motion.a>
    );
}
