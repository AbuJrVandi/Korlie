import { motion } from "framer-motion";
import { Star, Quote, Building2, User, Award } from "lucide-react";
import cynthia from "@/assets/team/Cynthia-Tsumake.png";

// Testimonial Interface
interface Testimonial {
    id: number;
    author: string;
    role: string;
    company: string;
    content: string;
    rating: number;
    imageUrl: string;
    featured?: boolean;
}

// Mock Testimonials Data
const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        author: "Cynthia Tsumake",
        role: "Managing Director",
        company: "Korlie Limited",
        content: "Korlie transformed our annual tech summit into an unforgettable experience. Their attention to detail and creative marketing approach exceeded all expectations. The event photography was absolutely stunning.",
        rating: 5,
        imageUrl: cynthia,
        featured: true
    },
    {
        id: 2,
        author: "Michael Chen",
        role: "Marketing Director",
        company: "Global Finance Corp",
        content: "Professional, reliable, and incredibly creative. Korlie's team delivered beyond our expectations for our product launch event.",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        author: "Emily Rodriguez",
        role: "VP of Operations",
        company: "InnovateTech",
        content: "Working with Korlie was seamless from start to finish. They understood our vision and brought it to life with exceptional execution.",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        author: "David Thompson",
        role: "Founder",
        company: "StartupHub Africa",
        content: "The marketing and event services provided by Korlie helped us establish a strong brand presence. Highly recommended!",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        author: "Amanda Williams",
        role: "Event Manager",
        company: "Corporate Events Plus",
        content: "Exceptional service and creativity. Korlie's team made our corporate gala a resounding success.",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        author: "James Patterson",
        role: "Chief Strategy Officer",
        company: "Digital Innovations Ltd",
        content: "From concept to execution, Korlie demonstrated professionalism and innovation at every step.",
        rating: 5,
        imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop"
    }
];

// Star Rating Component
function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    size={18}
                    className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                />
            ))}
        </div>
    );
}

export default function Testimonials() {
    const featuredTestimonial = TESTIMONIALS.find(t => t.featured);
    const regularTestimonials = TESTIMONIALS.filter(t => !t.featured);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-[hsl(var(--deep-navy))] via-gray-900 to-purple-900 text-white py-24 sm:py-32 overflow-hidden">
                {/* Background Glow Effects */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>

                <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex justify-center mb-6">
                            <Award size={64} className="text-purple-400" />
                        </div>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 font-display">
                            Client <span className="text-purple-gradient">Success Stories</span>
                        </h1>
                        <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto font-light">
                            Hear from the industry leaders who trust Korlie to deliver exceptional marketing and event experiences.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 py-16">
                {/* Featured Testimonial Spotlight */}
                {featuredTestimonial && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 max-w-5xl mx-auto"
                    >
                        <div className="relative bg-gradient-to-br from-[hsl(var(--deep-navy))] to-purple-900 rounded-2xl overflow-hidden shadow-xl">
                            <div className="grid lg:grid-cols-5 gap-6 p-6 sm:p-8">
                                {/* Left: Image */}
                                <div className="lg:col-span-2 relative">
                                    <div className="absolute -top-4 -left-4 w-20 h-20 bg-purple-500/30 rounded-full blur-2xl"></div>
                                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-500/30 rounded-full blur-2xl"></div>
                                    <img
                                        src={featuredTestimonial.imageUrl}
                                        alt={featuredTestimonial.author}
                                        className="relative z-10 w-full h-[280px] object-cover rounded-xl shadow-xl ring-2 ring-white/20"
                                    />
                                    <div className="absolute top-3 right-3 bg-[hsl(var(--royal-purple))] text-white px-3 py-1.5 rounded-full text-xs font-semibold font-display shadow-lg">
                                        Featured
                                    </div>
                                </div>

                                {/* Right: Content */}
                                <div className="lg:col-span-3 flex flex-col justify-center text-white">
                                    <Quote size={40} className="text-purple-400 mb-4" />
                                    <blockquote className="text-lg sm:text-xl font-light mb-6 leading-relaxed line-clamp-4">
                                        "{featuredTestimonial.content}"
                                    </blockquote>

                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="flex-1">
                                            <div className="text-xl font-bold font-display">{featuredTestimonial.author}</div>
                                            <div className="text-purple-300 text-sm">{featuredTestimonial.role}</div>
                                            <div className="flex items-center gap-2 text-gray-400 mt-1">
                                                <Building2 size={14} />
                                                <span className="text-xs">{featuredTestimonial.company}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <StarRating rating={featuredTestimonial.rating} />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Grid of Regular Testimonials */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {regularTestimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-gray-100 hover:border-purple-200 group">
                                {/* Header */}
                                <div className="flex items-start gap-4 mb-5">
                                    <img
                                        src={testimonial.imageUrl}
                                        alt={testimonial.author}
                                        className="w-16 h-16 rounded-full object-cover ring-2 ring-purple-100 group-hover:ring-[hsl(var(--royal-purple))] transition-all flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold text-gray-900 font-display truncate">{testimonial.author}</h3>
                                        <p className="text-sm text-gray-600 truncate">{testimonial.role}</p>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                            <Building2 size={12} className="flex-shrink-0" />
                                            <span className="truncate">{testimonial.company}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Quote Icon */}
                                <Quote size={32} className="text-purple-200 mb-3" />

                                {/* Content */}
                                <blockquote className="text-gray-700 flex-1 mb-5 leading-relaxed text-sm">
                                    "{testimonial.content}"
                                </blockquote>

                                {/* Rating */}
                                <StarRating rating={testimonial.rating} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-white py-16">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        {[
                            { value: "500+", label: "Events Delivered", icon: <Award size={32} /> },
                            { value: "98%", label: "Client Satisfaction", icon: <Star size={32} /> },
                            { value: "50+", label: "Enterprise Clients", icon: <Building2 size={32} /> },
                            { value: "10+", label: "Years Experience", icon: <User size={32} /> }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="inline-block p-4 bg-purple-50 rounded-full text-[hsl(var(--royal-purple))] mb-4 group-hover:bg-[hsl(var(--royal-purple))] group-hover:text-white transition-all">
                                    {stat.icon}
                                </div>
                                <div className="text-4xl sm:text-5xl font-bold text-gray-900 mb-2 font-display">{stat.value}</div>
                                <div className="text-gray-600">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-[hsl(var(--deep-navy))] to-purple-900 text-white py-20">
                <div className="container mx-auto px-4 sm:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl sm:text-5xl font-bold mb-6 font-display">
                            Join Our Success Stories
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Experience the same level of excellence that our clients rave about. Let's create something extraordinary together.
                        </p>
                        <a
                            href="/contact"
                            className="inline-block px-8 py-4 bg-[hsl(var(--royal-purple))] text-white font-semibold rounded-full hover:bg-purple-600 transition-all shadow-lg hover:shadow-xl hover-glow font-display"
                        >
                            Start Your Project
                        </a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
