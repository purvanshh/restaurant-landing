"use client";

import { Wine, MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

export function FooterSection() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative py-20 bg-[#0A0A0A] border-t border-white/5">
            <div className="container mx-auto px-6 lg:px-16">
                <div className="grid md:grid-cols-4 gap-12 lg:gap-16 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <ScrollReveal>
                            <div className="flex items-center gap-3 mb-6">
                                <Wine className="w-10 h-10 text-[#D4AF37]" />
                                <span className="font-serif text-3xl text-white">Épicurien</span>
                            </div>
                            <p className="text-[#999999] leading-relaxed max-w-md mb-6">
                                A culinary sanctuary where tradition meets innovation.
                                Every dish tells a story of passion, precision, and the finest ingredients from around the world.
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="flex">
                                    {[1, 2, 3].map((star) => (
                                        <span key={star} className="text-[#D4AF37]">★</span>
                                    ))}
                                </div>
                                <span className="text-[#999999] text-sm">3 Michelin Stars</span>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Quick links */}
                    <div>
                        <ScrollReveal delay={0.1}>
                            <h4 className="text-white font-medium tracking-wide mb-6">Experience</h4>
                            <ul className="space-y-3">
                                {['Our Story', 'The Menu', 'Wine Cellar', 'Private Dining', 'Gift Cards'].map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-[#999999] hover:text-[#D4AF37] transition-colors duration-300 text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </ScrollReveal>
                    </div>

                    {/* Contact */}
                    <div>
                        <ScrollReveal delay={0.2}>
                            <h4 className="text-white font-medium tracking-wide mb-6">Contact</h4>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-4 h-4 text-[#D4AF37] mt-1 flex-shrink-0" />
                                    <span className="text-[#999999] text-sm">
                                        42 Rue de la Gastronomie<br />75008 Paris, France
                                    </span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                                    <span className="text-[#999999] text-sm">+33 1 42 68 82 00</span>
                                </li>
                            </ul>

                            {/* Social */}
                            <div className="flex gap-3 mt-6">
                                <a
                                    href="#"
                                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#CCCCCC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300"
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-4 h-4" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#CCCCCC] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300"
                                    aria-label="Facebook"
                                >
                                    <Facebook className="w-4 h-4" />
                                </a>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-white/5">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-[#666666] text-sm">
                            © {currentYear} Épicurien. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <a href="#" className="text-[#666666] hover:text-[#999999] text-sm transition-colors duration-300">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-[#666666] hover:text-[#999999] text-sm transition-colors duration-300">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative top border gradient */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
        </footer>
    );
}
