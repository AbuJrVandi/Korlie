import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Mail, Camera, MessageSquare, Award, FileText, Image as ImageIcon, Video, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import logoImage from "@/assets/logo/Korlie_Lion_White_Clear.png";

export function MarketingAndEventNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [location] = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Check if we're on the home page
    const isHomePage = location === '/';

    // On internal pages, always show white navbar. On home, show white only when scrolled.
    const showWhiteNav = !isHomePage || scrolled || isOpen;

    // Marketing & Event Services
    const marketingServices = [
        {
            name: "Event Photography",
            href: "/marketing-event/gallery",
            icon: <Camera size={20} className="text-purple-500" />,
            desc: "Professional event coverage",
            featured: true
        },
        {
            name: "Brand Marketing",
            href: "/marketing-event/brand",
            icon: <Award size={20} className="text-indigo-500" />,
            desc: "Strategic brand positioning",
            featured: false
        },
        {
            name: "Client Testimonials",
            href: "/marketing-event/testimonials",
            icon: <MessageSquare size={20} className="text-pink-500" />,
            desc: "Success stories & reviews",
            featured: true
        },
        {
            name: "Content Creation",
            href: "/marketing-event/content",
            icon: <FileText size={20} className="text-blue-500" />,
            desc: "Engaging narratives",
            featured: false
        }
    ];

    // Media & Assets
    const mediaAssets = [
        {
            name: "Event Gallery",
            href: "/marketing-event/gallery",
            icon: <ImageIcon size={18} className="text-purple-600" />,
            desc: "Browse our work",
            preview: "🖼️"
        },
        {
            name: "Video Highlights",
            href: "/marketing-event/videos",
            icon: <Video size={18} className="text-red-600" />,
            desc: "Watch event recaps",
            preview: "🎬"
        },
        {
            name: "Brand Assets",
            href: "/marketing-event/assets",
            icon: <Download size={18} className="text-green-600" />,
            desc: "Download resources",
            preview: "📦"
        }
    ];

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${showWhiteNav ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between relative">
                <Link href="/">
                    <a className="flex items-center gap-2 group z-50 relative">
                        <img
                            src={logoImage}
                            alt="Korlie Logo"
                            className={`h-10 sm:h-12 w-auto object-contain transition-all group-hover:scale-105 ${showWhiteNav ? "invert" : ""
                                }`}
                        />
                    </a>
                </Link>

                {/* Desktop Navigation with Radix UI */}
                <NavigationMenu.Root className="hidden md:block relative z-50">
                    <NavigationMenu.List className="flex items-center gap-2">

                        {/* Marketing & Event Mega Menu */}
                        <NavigationMenu.Item>
                            <NavigationMenu.Trigger className="group flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 data-[state=open]:bg-purple-50 data-[state=open]:text-[hsl(var(--royal-purple))] text-gray-700">
                                <span className="font-display font-semibold">Marketing & Event</span>
                                <svg
                                    className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
                                    aria-hidden="true"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </NavigationMenu.Trigger>

                            <NavigationMenu.Content className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[90vw] max-w-[800px]">
                                <motion.div
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden p-6"
                                >
                                    <div className="grid grid-cols-3 gap-6">
                                        {/* Services Column */}
                                        <div className="col-span-2">
                                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 font-display">
                                                Services
                                            </h3>
                                            <div className="grid grid-cols-2 gap-3">
                                                {marketingServices.map((item) => (
                                                    <Link key={item.name} href={item.href}>
                                                        <a className={`flex items-start gap-3 p-4 rounded-xl hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 transition-all group ${item.featured ? 'border-2 border-purple-100' : 'border border-gray-100'
                                                            }`}>
                                                            <div className="mt-1 p-2 bg-gray-50 rounded-lg group-hover:bg-white group-hover:shadow-md transition-all">
                                                                {item.icon}
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="text-sm font-semibold text-gray-900 group-hover:text-[hsl(var(--royal-purple))] transition-colors font-display">
                                                                    {item.name}
                                                                    {item.featured && (
                                                                        <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                                                                            Popular
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <div className="text-xs text-gray-500 mt-1">{item.desc}</div>
                                                            </div>
                                                        </a>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Media & Assets Column */}
                                        <div>
                                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 font-display">
                                                Media & Assets
                                            </h3>
                                            <div className="space-y-2">
                                                {mediaAssets.map((item) => (
                                                    <Link key={item.name} href={item.href}>
                                                        <a className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                                                            <div className="text-2xl">{item.preview}</div>
                                                            <div>
                                                                <div className="flex items-center gap-2">
                                                                    {item.icon}
                                                                    <span className="text-sm font-semibold text-gray-900 group-hover:text-[hsl(var(--royal-purple))] transition-colors">
                                                                        {item.name}
                                                                    </span>
                                                                </div>
                                                                <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                                                            </div>
                                                        </a>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer CTA */}
                                    <div className="mt-6 pt-4 border-t border-gray-100 bg-gradient-to-r from-purple-50 to-pink-50 -mx-6 -mb-6 px-6 py-4 flex justify-between items-center">
                                        <div className="text-xs text-gray-600 font-display">
                                            ✨ Need a custom marketing strategy?
                                        </div>
                                        <Link href="/contact">
                                            <a className="text-xs font-semibold text-[hsl(var(--royal-purple))] hover:underline font-display flex items-center gap-1">
                                                Contact our team
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </a>
                                        </Link>
                                    </div>
                                </motion.div>
                            </NavigationMenu.Content>
                        </NavigationMenu.Item>

                        {/* Other Navigation Items */}
                        <NavigationMenu.Item>
                            <Link href="/about">
                                <a className={`px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 font-display ${location === '/about' ? 'text-primary bg-blue-50' : 'text-gray-700'
                                    }`}>
                                    About
                                </a>
                            </Link>
                        </NavigationMenu.Item>

                        <NavigationMenu.Item>
                            <Link href="/services">
                                <a className={`px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 font-display ${location === '/services' ? 'text-primary bg-blue-50' : 'text-gray-700'
                                    }`}>
                                    Services
                                </a>
                            </Link>
                        </NavigationMenu.Item>

                        <NavigationMenu.Item>
                            <Link href="/contact">
                                <a className={`px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 font-display ${location === '/contact' ? 'text-primary bg-blue-50' : 'text-gray-700'
                                    }`}>
                                    Contact
                                </a>
                            </Link>
                        </NavigationMenu.Item>

                        <NavigationMenu.Indicator className="data-[state=visible]:animate-fadeIn data-[state=hidden]:animate-fadeOut top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden transition-[width,transform_250ms_ease]">
                            <div className="relative top-[70%] h-2 w-2 rotate-45 rounded-tl-sm bg-white border border-gray-100" />
                        </NavigationMenu.Indicator>
                    </NavigationMenu.List>

                    <div className="perspective-[2000px] absolute top-full left-0 flex w-full justify-center">
                        <NavigationMenu.Viewport className="data-[state=open]:animate-scaleIn data-[state=closed]:animate-scaleOut relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full origin-[top_center] overflow-hidden rounded-md bg-white transition-[width,_height] duration-300 sm:w-[var(--radix-navigation-menu-viewport-width)]" />
                    </div>
                </NavigationMenu.Root>

                {/* Email Icon */}
                <div className="hidden md:block">
                    <a
                        href="mailto:info@korlie.com"
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-[hsl(var(--royal-purple))] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover-glow"
                        title="Email Us"
                    >
                        <Mail size={20} />
                    </a>
                </div>

                {/* Mobile Toggle */}
                <div className="flex items-center gap-3 sm:gap-4 md:hidden">
                    <a
                        href="mailto:info@korlie.com"
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-[hsl(var(--royal-purple))] hover:text-white transition-all duration-300"
                    >
                        <Mail size={20} />
                    </a>
                    <button
                        className="p-2 text-gray-600 relative z-50 touch-manipulation"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 w-full h-screen bg-white z-40 pt-20 sm:pt-24 px-6 overflow-y-auto pb-8"
                    >
                        <div className="flex flex-col gap-6 sm:gap-8">
                            <Link href="/">
                                <a onClick={() => setIsOpen(false)} className="text-xl sm:text-2xl font-bold text-gray-900 touch-manipulation font-display">
                                    Home
                                </a>
                            </Link>

                            <div className="space-y-3 sm:space-y-4">
                                <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider font-display">
                                    Marketing & Event
                                </div>
                                {marketingServices.map((item) => (
                                    <Link key={item.name} href={item.href}>
                                        <a onClick={() => setIsOpen(false)} className="block text-base sm:text-lg font-medium text-gray-800 py-1 touch-manipulation">
                                            {item.name}
                                        </a>
                                    </Link>
                                ))}
                            </div>

                            <div className="space-y-3 sm:space-y-4">
                                <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider font-display">
                                    Media
                                </div>
                                {mediaAssets.map((item) => (
                                    <Link key={item.name} href={item.href}>
                                        <a onClick={() => setIsOpen(false)} className="block text-base sm:text-lg font-medium text-gray-800 py-1 touch-manipulation">
                                            {item.name}
                                        </a>
                                    </Link>
                                ))}
                            </div>

                            <Link href="/about">
                                <a onClick={() => setIsOpen(false)} className="text-xl sm:text-2xl font-bold text-gray-900 touch-manipulation font-display">
                                    About
                                </a>
                            </Link>

                            <Link href="/services">
                                <a onClick={() => setIsOpen(false)} className="text-xl sm:text-2xl font-bold text-gray-900 touch-manipulation font-display">
                                    Services
                                </a>
                            </Link>

                            <Link href="/contact">
                                <a onClick={() => setIsOpen(false)} className="text-xl sm:text-2xl font-bold text-gray-900 touch-manipulation font-display">
                                    Contact
                                </a>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
