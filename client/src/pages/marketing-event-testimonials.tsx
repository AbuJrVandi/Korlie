import { motion } from "framer-motion";
import { Star, Quote, Building2, Award, TrendingUp, Users, Target, Zap } from "lucide-react";
import cynthia from "@/assets/team/Cynthia-Tsumake.png";
import mohamedMassaquoi from "@/assets/Testimonials/MR. MOHAMED MUBASHIR MASSAQUOI.png";
import amaraBrewah from "@/assets/Testimonials/Amara Brewah.png";
import williamFayiaSellu from "@/assets/Testimonials/MR. WILLIAM FAYIA SELLU.png";
import mohamedOnanahJalloh from "@/assets/Testimonials/Mr._Mohamed_Onanah_Jalloh-removebg-preview.png";
import paulJosephAmara from "@/assets/Testimonials/Mr. Paul Joseph Amara .jpg";
import kabinehMKallon from "@/assets/Testimonials/Mr. Kabineh M. Kallon.jpg";


// Testimonial Interface
interface Testimonial {
    id: number;
    author: string;
    role: string;
    company: string;
    content: string;
    rating: number;
    imageUrl: string;
    category: string;
    featured?: boolean;
}

// Professional Testimonials Data
const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        author: "Cynthia Tsumake",
        role: "Managing Director",
        company: "Korlie Limited",
        content: "Responsible for leading the business, guiding technology direction, managing teams, ensuring financial health, and driving innovation.",
        rating: 5,
        imageUrl: cynthia,
        category: "Leadership / Executive Team",
        featured: true
    },
    {
        id: 2,
        author: "MR. MOHAMED MUBASHIR MASSAQUOI",
        role: "Director General",
        company: "National Civil Registration Authority",
        content: "Partnering with Korlie has significantly enhanced the efficiency and quality of our national operations. Their technological expertise and innovative solutions brought clarity, structure, and precision to our workflows. The level of professionalism demonstrated by their team—from planning through delivery—was exceptional. Korlie’s solutions have truly strengthened our institution’s capacity and impact.",
        rating: 4,
        imageUrl: mohamedMassaquoi,
        category: "Civil Registry / National Registration"
    },
    {
        id: 3,
        author: "Amara Brewah",
        role: "Director General",
        company: "National Communications Authority",
        content: "Korlie delivered a marketing and communication strategy that exceeded all expectations. Their deep understanding of the local landscape, paired with global best practices, enabled the successful launch of our key initiatives. The campaign generated outstanding engagement and visibility. Korlie’s strategic execution makes them a trusted partner for high-impact national projects.",
        rating: 3,
        imageUrl: amaraBrewah,
        category: "Regulatory Authorities"
    },
    {
        id: 4,
        author: "MR. William Fayia Sellu",
        role: "Inspector-General of Police",
        company: "Sierra Leone Police",
        content: "Korlie played a pivotal role in strengthening the visibility and public image of the Sierra Leone Police within the national tech and security ecosystem. Their structured approach, attention to detail, and mastery of event execution made every engagement impactful. Korlie’s strategic insights and creative excellence continue to support our progress and operational modernization.",
        rating: 5,
        imageUrl: williamFayiaSellu,
        category: "Security & Law Enforcement"
    },
    {
        id: 5,
        author: "Mr. Mohamed Onanah Jalloh",
        role: "Executive Director",
        company: "National Youth Service (NYS)",
        content: "Korlie Limited has been an exceptional technology partner for the National Youth Service. Their WanGov platform has transformed our service enrollment process by enabling applicants to register online quickly and accurately. This digital shift has made our operations more efficient, reduced administrative delays, and improved our ability to serve young people across the country. Korlie’s professionalism, innovation, and commitment to delivering reliable solutions have played a significant role in strengthening the NYS program.",
        rating: 5,
        imageUrl: mohamedOnanahJalloh,
        category: "Youth Development & Empowerment"
    },
    {
        id: 6,
        author: "Mr. Paul Joseph Amara",
        role: "Chief Executive Officer (CEO)",
        company: "Students' Loan Scheme",
        content: "Korlie Limited has transformed the way we deliver student financial assistance in Sierra Leone. Through their Wangov education and teaching services platform, students across the country can now apply for financial aid from anywhere—securely, reliably, and without barriers. The system has significantly improved accessibility, transparency, and processing speed for our national student loan scheme. Korlie’s technology and implementation expertise helped us modernize our operations and reach thousands of students more efficiently than ever before.",
        rating: 5,
        imageUrl: paulJosephAmara,
        category: "Education Financing / Student Financial Aid"
    },
    {
        id: 7,
        author: "Mr. Kabineh M. Kallon",
        role: "Chairman, NRA Board of Directors",
        company: "National Revenue Authority",
        content: "Korlie’s solutions have been transformational for us. Their strategic approach, deep technical expertise, and commitment to excellence delivered results beyond expectations. The platforms they developed for us have improved efficiency, strengthened our operations, and demonstrated what modern technology can achieve when done right. Korlie continues to stand out as a trusted partner for innovation and national development.",
        rating: 5,
        imageUrl: kabinehMKallon,
        category: "Taxation & Revenue Administration"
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

export default function MarketingEventTestimonials() {
    const featuredTestimonial = TESTIMONIALS.find(t => t.featured);
    const regularTestimonials = TESTIMONIALS.filter(t => !t.featured);

    const stats = [
        { value: "500+", label: "Events Delivered", icon: Award },
        { value: "98%", label: "Client Satisfaction", icon: TrendingUp },
        { value: "50+", label: "Enterprise Clients", icon: Building2 }

    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50">
            {/* Hero Section with Background Image */}
            <div className="relative text-white py-20 sm:py-28 overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&auto=format&fit=crop"
                        alt="Testimonials Background"
                        className="w-full h-full min-h-[400px] object-contain sm:object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/95 via-blue-900/90 to-indigo-900/95" />
                </div>

                {/* Animated Background Elements */}
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute top-10 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.3, 1, 1.3],
                        opacity: [0.5, 0.3, 0.5],
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                />

                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-block mb-6 p-4 bg-white/10 backdrop-blur-sm rounded-full"
                        >
                            <Award size={48} className="text-indigo-200" />
                        </motion.div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                            Client Success Stories
                        </h1>
                        <p className="text-xl sm:text-2xl text-indigo-100 max-w-3xl mx-auto font-light leading-relaxed">
                            Hear from the industry leaders who trust Korlie Limited to deliver
                            exceptional marketing and event experiences across Sierra Leone.
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 py-16">
                {/* Featured Testimonial Spotlight */}
                {featuredTestimonial && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-16 max-w-5xl mx-auto"
                    >
                        <div className="relative bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-900 rounded-2xl overflow-hidden shadow-xl">
                            <div className="absolute inset-0">
                                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/10 to-transparent" />
                                <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-indigo-500/10 to-transparent" />
                            </div>

                            <div className="grid lg:grid-cols-5 gap-6 p-6 sm:p-8 relative z-10">
                                {/* Left: Image */}
                                <div className="lg:col-span-2 relative">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className="relative"
                                    >
                                        <img
                                            src={featuredTestimonial.imageUrl}
                                            alt={featuredTestimonial.author}
                                            className="w-full h-[280px] object-cover rounded-xl shadow-xl ring-2 ring-white/20"
                                        />
                                    </motion.div>
                                    <div className="absolute -top-3 -right-3 bg-yellow-400 text-indigo-900 px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5">
                                        <Zap size={16} />
                                        Featured
                                    </div>
                                </div>

                                {/* Right: Content */}
                                <div className="lg:col-span-3 flex flex-col justify-center text-white">
                                    <Quote size={40} className="text-indigo-300 mb-4" />
                                    <blockquote className="text-lg sm:text-xl font-light mb-6 leading-relaxed line-clamp-4">
                                        "{featuredTestimonial.content}"
                                    </blockquote>

                                    <div className="space-y-3">
                                        <div>
                                            <div className="text-xl font-bold">{featuredTestimonial.author}</div>
                                            <div className="text-indigo-300 text-sm">{featuredTestimonial.role}</div>
                                        </div>

                                        <div className="flex items-center gap-2 text-indigo-200">
                                            <Building2 size={16} />
                                            <span className="text-sm">{featuredTestimonial.company}</span>
                                        </div>

                                        <div className="inline-block bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                                            <span className="text-xs font-semibold">{featuredTestimonial.category}</span>
                                        </div>

                                        <div className="pt-2">
                                            <StarRating rating={featuredTestimonial.rating} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Regular Testimonials Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 max-w-7xl mx-auto">
                    {regularTestimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <motion.div
                                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="bg-white rounded-2xl p-6 shadow-lg h-full flex flex-col border border-gray-100"
                            >
                                {/* Header */}
                                <div className="flex items-start gap-4 mb-5">
                                    <motion.img
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        src={testimonial.imageUrl}
                                        alt={testimonial.author}
                                        className="w-16 h-16 rounded-full object-cover ring-4 ring-indigo-100 flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold text-gray-900 truncate">{testimonial.author}</h3>
                                        <p className="text-sm text-gray-600 font-medium truncate">{testimonial.role}</p>
                                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                            <Building2 size={14} className="flex-shrink-0" />
                                            <span className="truncate">{testimonial.company}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Category Badge */}
                                <div className="mb-4">
                                    <span className="inline-block bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                                        {testimonial.category}
                                    </span>
                                </div>

                                {/* Quote */}
                                <Quote size={32} className="text-indigo-100 mb-3" />

                                {/* Content */}
                                <blockquote className="text-gray-700 flex-1 mb-5 leading-relaxed text-sm">
                                    "{testimonial.content}"
                                </blockquote>

                                {/* Rating */}
                                <StarRating rating={testimonial.rating} />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>


            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-indigo-900 text-white py-20">
                <div className="container mx-auto px-4 sm:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Users size={64} className="mx-auto mb-6 text-indigo-300" />
                        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                            Join Our Success Stories
                        </h2>
                        <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto leading-relaxed">
                            Experience the same level of excellence that our clients rave about.
                            Let's create something extraordinary together.
                        </p>
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block px-8 py-4 bg-white text-indigo-900 font-semibold rounded-full hover:bg-indigo-50 transition-all shadow-lg hover:shadow-xl"
                        >
                            Start Your Project
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
