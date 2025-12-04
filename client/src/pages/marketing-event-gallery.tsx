import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Share2, Eye, Calendar, MapPin, Users } from "lucide-react";
import flyer1 from "@/assets/marketing and events/Flyers1.jpeg";
import flyer2 from "@/assets/marketing and events/flyers2.jpg";
import flyer3 from "@/assets/marketing and events/flyers3.jpeg";

// Gallery Item Interface
interface GalleryItem {
    id: number;
    title: string;
    category: "Flyers" | "tech" | "launch" | "conference" | "all";
    imageUrl: string;
    location: string;
    date: string;
}

// Professional Gallery Data with Real Unsplash Images
const GALLERY_ITEMS: GalleryItem[] = [
    {
        id: 1,
        title: "Tech Innovation Summit 2024",
        category: "tech",
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
        location: "Freetown Convention Center",
        date: "March 15, 2024"
    },
    {
        id: 2,
        title: "Annual Corporate Gala",
        category: "Flyers",
        imageUrl: flyer1,
        location: "Radisson Blu Mammy Yoko",
        date: "February 20, 2024"
    },
    {
        id: 3,
        title: "Product Launch Event",
        category: "launch",
        imageUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&auto=format&fit=crop",
        location: "Bintumani Hotel",
        date: "January 10, 2024"
    },
    {
        id: 4,
        title: "Business Leadership Forum",
        category: "conference",
        imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop",
        location: "Freetown International Conference Center",
        date: "April 5, 2024"
    },
    {
        id: 5,
        title: "Digital Innovation Workshop",
        category: "tech",
        imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&auto=format&fit=crop",
        location: "Sierra Leone Innovation Hub",
        date: "May 12, 2024"
    },
    {
        id: 6,
        title: "Brand Strategy Summit",
        category: "Flyers",
        imageUrl: flyer2,
        location: "Atlantic Lumley Hotel",
        date: "June 18, 2024"
    },
    {
        id: 7,
        title: "Startup Pitch Competition",
        category: "launch",
        imageUrl: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&auto=format&fit=crop",
        location: "Impact Hub Freetown",
        date: "July 22, 2024"
    },
    {
        id: 8,
        title: "Tech Leaders Conference",
        category: "conference",
        imageUrl: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&auto=format&fit=crop",
        location: "Radisson Blu Mammy Yoko",
        date: "August 8, 2024"
    },
    {
        id: 9,
        title: "Excellence Awards Ceremony",
        category: "Flyers",
        imageUrl: flyer3,
        location: "Bintumani Hotel",
        date: "September 14, 2024"
    }
];

const categories = [
    { id: "all", name: "All Events", icon: Camera },
    { id: "Flyers", name: "Flyers", icon: Users },
    { id: "tech", name: "Tech Events", icon: Eye },
    { id: "launch", name: "Product Launches", icon: Share2 },
    { id: "conference", name: "Conferences", icon: MapPin }
];

export default function MarketingEventGallery() {
    const [activeCategory, setActiveCategory] = useState<"all" | "corporate" | "tech" | "launch" | "conference">("all");

    const filteredItems = activeCategory === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(item => item.category === activeCategory);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
            {/* Hero Section with Background Image */}
            <div className="relative text-white py-20 sm:py-28 overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&auto=format&fit=crop"
                        alt="Event Background"
                        className="w-full h-full min-h-[400px] object-contain sm:object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-800/90 to-indigo-900/95" />
                </div>

                {/* Animated Background Elements */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute top-10 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [90, 0, 90],
                    }}
                    transition={{ duration: 25, repeat: Infinity }}
                    className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
                />

                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-block mb-6 p-4 bg-white/10 backdrop-blur-sm rounded-full"
                        >
                            <Camera size={48} className="text-blue-200" />
                        </motion.div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                            Events Gallery
                        </h1>
                        <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
                            Explore our portfolio of premium corporate events, technology showcases,
                            and industry-leading conferences across Sierra Leone.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <Calendar className="text-blue-300" size={20} />
                                <span>50+ Events Covered</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Camera className="text-blue-300" size={20} />
                                <span>1000+ Photos Available</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="text-blue-300" size={20} />
                                <span>15,000+ Attendees</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Filter Section */}
            <div className="sticky top-20 z-40 bg-white/90 backdrop-blur-lg border-b border-gray-200 shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 py-6">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {categories.map((category, index) => {
                            const Icon = category.icon;
                            return (
                                <motion.button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id as any)}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeCategory === category.id
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50 scale-105"
                                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 hover:border-blue-300"
                                        }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Icon size={18} />
                                    {category.name}
                                </motion.button>
                            );
                        })}
                    </div>
                    <div className="text-center mt-4 text-sm text-gray-600">
                        Showing {filteredItems.length} {filteredItems.length === 1 ? 'event' : 'events'}
                    </div>
                </div>
            </div>

            {/* Gallery Grid */}
            <div className="container mx-auto px-4 sm:px-6 py-16">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                layout
                                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                            >
                                {/* Image Container */}
                                <div className="relative h-80 overflow-hidden">
                                    <img
                                        src={item.imageUrl}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                                    {/* Quick Share Action - Top Right */}
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                                            title="Share"
                                        >
                                            <Share2 size={18} className="text-blue-600" />
                                        </motion.button>
                                    </div>

                                    {/* Event Info - Bottom */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                        <div className="space-y-2 text-white/90">
                                            <div className="flex items-center gap-2 text-sm">
                                                <MapPin size={14} />
                                                <span>{item.location}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Calendar size={14} />
                                                <span>{item.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>

                {filteredItems.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <Camera size={64} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-xl text-gray-500">No events found in this category</p>
                    </motion.div>
                )}
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
                <div className="container mx-auto px-4 sm:px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                            Need Event Coverage?
                        </h2>
                        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                            Let Korlie Limited capture your next corporate event with premium photography
                            and videography services.
                        </p>
                        <motion.a
                            href="/contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block px-8 py-4 bg-white text-blue-900 font-semibold rounded-full hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl"
                        >
                            Get in Touch
                        </motion.a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
