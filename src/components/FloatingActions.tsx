'use client';

import { ChevronUp, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WhatsappIcon } from 'react-share';


const PHONE_NUMBER = '+91916262929248'; // ← replace
const WHATSAPP_NUMBER = '916262929248'; // without +
const WHATSAPP_MESSAGE = 'Hi, I want to book a studio slot.';

export default function FloatingActions() {
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        const onScroll = () => setShowTop(window.scrollY > 350);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const openWhatsApp = () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
        window.open(url, '_blank');
    };

    const makeCall = () => {
        window.location.href = `tel:${PHONE_NUMBER}`;
    };

    return (
        <div className="fixed z-[1300] flex flex-col gap-[4.8px] sm:right-4 sm:bottom-7 right-4 bottom-5  ">
            {/* Scroll to top */}
            {showTop && (
                <button
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:bg-blue-700 active:scale-95"
                >
                    <ChevronUp />
                </button>
            )}

            {/* Call */}
            <button
                onClick={makeCall}
                aria-label="Call us"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#1976d2] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-[#1565c0] transition-colors active:scale-95"
            >
                <Phone />
            </button>

            {/* WhatsApp */}
            <button
                onClick={openWhatsApp}
                aria-label="Chat on WhatsApp"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-[#1EBE5D] transition-colors active:scale-95"
            >
                <WhatsappIcon />
            </button>
        </div>
    );
}
