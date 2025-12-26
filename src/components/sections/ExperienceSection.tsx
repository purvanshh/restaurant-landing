"use client";

import Image from 'next/image';
import { ScrollReveal, StaggerReveal } from '@/components/animations/ScrollReveal';
import { Utensils, Clock, Star } from 'lucide-react';

const stats = [
    { icon: Clock, value: "25+", label: "Years of Excellence" },
    { icon: Star, value: "3", label: "Michelin Stars" },
    { icon: Utensils, value: "24", label: "Exclusive Seats" },
];

export function ExperienceSection() {
    return (
        <section id="experience" className="relative py-32 bg-[#0A0A0A]">
            {/* Decorative line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />

            <div className="container mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Image side */}
                    <ScrollReveal className="relative">
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                                alt="Elegant restaurant interior with intimate lighting"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                        </div>

                        {/* Floating accent box */}
                        <div className="absolute -bottom-8 -right-8 lg:right-8 bg-[#111111] border border-[#D4AF37]/30 p-8 max-w-xs">
                            <p className="font-serif text-3xl text-[#D4AF37] mb-2">Est. 1999</p>
                            <p className="text-[#CCCCCC] text-sm tracking-wide">
                                A legacy of culinary excellence spanning over two decades
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Content side */}
                    <div className="lg:pl-8">
                        <ScrollReveal>
                            <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-4">
                                Our Philosophy
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.1}>
                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8 leading-tight">
                                Where Every Dish Tells a <span className="text-[#D4AF37]">Story</span>
                            </h2>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <p className="text-[#CCCCCC] text-lg leading-relaxed mb-6">
                                Our philosophy is simple: source the finest ingredients, treat them with respect,
                                and present them in ways that surprise and delight. Each plate is a canvas,
                                each flavor a brushstroke in our culinary masterpiece.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.3}>
                            <p className="text-[#999999] leading-relaxed mb-12">
                                From the rolling hills of Tuscany to the coastal waters of Japan,
                                we bring the world's finest ingredients to your table. Our commitment
                                to sustainability means every bite supports responsible farming and fishing practices.
                            </p>
                        </ScrollReveal>

                        {/* Stats */}
                        <StaggerReveal className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10" stagger={0.15}>
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center lg:text-left">
                                    <stat.icon className="w-6 h-6 text-[#D4AF37] mx-auto lg:mx-0 mb-3" />
                                    <p className="font-serif text-3xl lg:text-4xl text-white mb-1">{stat.value}</p>
                                    <p className="text-[#999999] text-xs tracking-widest uppercase">{stat.label}</p>
                                </div>
                            ))}
                        </StaggerReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
