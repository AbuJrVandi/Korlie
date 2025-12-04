import { motion } from "framer-motion";
import { Link } from "wouter";
import {
    Code, CreditCard, Shield, Server, BarChart, Smartphone,
    ArrowRight, CheckCircle, Zap, Users, Globe, Target,
    Layers, Cloud, Lock, TrendingUp, Cpu, Database
} from "lucide-react";
import { ParticlesBackground, GridBackground } from "@/components/ui/animated-backgrounds";
import logoImage from "@/assets/logo/Korlie_Lion_White_Clear.png";

export default function Solutions() {
    const solutions = [
        {
            id: "tenkipay",
            category: "FinTech",
            title: "TenkiPay - Digital Payment Platform",
            tagline: "Revolutionizing Digital Payments in West Africa",
            icon: <CreditCard size={48} />,
            color: "from-indigo-600 to-purple-600",
            bg: "bg-indigo-50",
            image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            description: "Our flagship payment solution enabling seamless, secure transactions across mobile money, bank transfers, and digital wallets.",
            keyFeatures: [
                "Multi-channel payment processing",
                "Real-time transaction monitoring",
                "Advanced fraud detection",
                "Mobile money integration",
                "Merchant dashboard & analytics",
                "API for third-party integration"
            ],
            impact: [
                { metric: "100K+", label: "Active Users" },
                { metric: "SLL 50M+", label: "Transactions Monthly" },
                { metric: "99.9%", label: "Uptime" },
                { metric: "2s", label: "Avg Transaction Time" }
            ],
            technologies: ["React Native", "Node.js", "PostgreSQL", "Redis", "AWS"]
        },
        {
            id: "plus232",
            category: "Mobile Services",
            title: "Plus232 - Community Platform",
            tagline: "Connecting Communities Across Sierra Leone",
            icon: <Smartphone size={48} />,
            color: "from-blue-600 to-cyan-600",
            bg: "bg-blue-50",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            description: "A comprehensive mobile platform connecting businesses, services, and communities with advanced mapping and directory features.",
            keyFeatures: [
                "Interactive mapping system",
                "Business directory & listings",
                "Location-based services",
                "Community marketplace",
                "Real-time notifications",
                "Multi-language support"
            ],
            impact: [
                { metric: "50K+", label: "Registered Users" },
                { metric: "5,000+", label: "Business Listings" },
                { metric: "95%", label: "User Satisfaction" },
                { metric: "10K+", label: "Daily Searches" }
            ],
            technologies: ["Flutter", "Google Maps API", "Firebase", "Node.js"]
        },
        {
            id: "enterprise-solutions",
            category: "Enterprise Software",
            title: "Custom Enterprise Solutions",
            tagline: "Tailored Software for Business Growth",
            icon: <Code size={48} />,
            color: "from-blue-600 to-indigo-600",
            bg: "bg-blue-50",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            description: "Bespoke enterprise software solutions including ERP, CRM, inventory management, and workflow automation systems.",
            keyFeatures: [
                "Custom ERP systems",
                "CRM & sales automation",
                "Inventory management",
                "HR & payroll systems",
                "Business intelligence dashboards",
                "Process automation"
            ],
            impact: [
                { metric: "20+", label: "Enterprise Clients" },
                { metric: "40%", label: "Avg Cost Reduction" },
                { metric: "3x", label: "Productivity Increase" },
                { metric: "24/7", label: "Support Available" }
            ],
            technologies: ["React", "TypeScript", "Python", "PostgreSQL", "Docker"]
        },
        {
            id: "cloud-infrastructure",
            category: "Cloud Services",
            title: "Cloud Infrastructure Management",
            tagline: "Scalable, Secure Cloud Solutions",
            icon: <Cloud size={48} />,
            color: "from-purple-600 to-pink-600",
            bg: "bg-purple-50",
            image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            description: "Complete cloud infrastructure setup, migration, and management services for businesses of all sizes.",
            keyFeatures: [
                "Cloud migration services",
                "Infrastructure as Code",
                "Auto-scaling configurations",
                "Disaster recovery setup",
                "Cost optimization",
                "24/7 monitoring"
            ],
            impact: [
                { metric: "99.99%", label: "Infrastructure Uptime" },
                { metric: "30%", label: "Cost Savings" },
                { metric: "50+", label: "Managed Servers" },
                { metric: "<1min", label: "Recovery Time" }
            ],
            technologies: ["AWS", "Azure", "Terraform", "Kubernetes", "Docker"]
        },
        {
            id: "cybersecurity",
            category: "Security",
            title: "Cybersecurity Solutions",
            tagline: "Protecting Digital Assets",
            icon: <Shield size={48} />,
            color: "from-red-600 to-orange-600",
            bg: "bg-red-50",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            description: "Comprehensive security solutions including vulnerability assessments, penetration testing, and compliance consulting.",
            keyFeatures: [
                "Security audits & assessments",
                "Penetration testing",
                "Compliance consulting",
                "Incident response",
                "Security awareness training",
                "SIEM implementation"
            ],
            impact: [
                { metric: "100%", label: "Threats Detected" },
                { metric: "15+", label: "Certified Experts" },
                { metric: "500+", label: "Vulnerabilities Fixed" },
                { metric: "ISO", label: "Compliant" }
            ],
            technologies: ["Burp Suite", "Metasploit", "Wireshark", "SIEM", "IDS/IPS"]
        },
        {
            id: "ai-solutions",
            category: "AI & Analytics",
            title: "AI-Powered Business Solutions",
            tagline: "Intelligence for Decision Making",
            icon: <Cpu size={48} />,
            color: "from-teal-600 to-green-600",
            bg: "bg-teal-50",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
            description: "Artificial intelligence and machine learning solutions for predictive analytics, automation, and intelligent decision-making.",
            keyFeatures: [
                "Predictive analytics",
                "Natural language processing",
                "Computer vision applications",
                "Chatbots & virtual assistants",
                "Recommendation engines",
                "Data mining & analysis"
            ],
            impact: [
                { metric: "85%", label: "Prediction Accuracy" },
                { metric: "10TB+", label: "Data Processed" },
                { metric: "60%", label: "Time Saved" },
                { metric: "5+", label: "AI Models Deployed" }
            ],
            technologies: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenAI"]
        }
    ];

    return (
        <div className="min-h-screen pt-16 md:pt-20">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 overflow-hidden">
                <ParticlesBackground />

                {/* Korlie Logo Background Watermark */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none z-0">
                    <img
                        src={logoImage}
                        alt="Korlie Background"
                        className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] object-contain animate-pulse"
                        style={{ filter: 'blur(2px)' }}
                    />
                </div>

                {/* Animated background orbs */}
                <div className="absolute inset-0 opacity-30 z-0">
                    <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
                    <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-cyan-500 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                <div className="container mx-auto px-4 sm:px-6 relative z-10 py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-5xl mx-auto text-center text-white"
                    >
                        <motion.span
                            className="inline-block py-2 px-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm sm:text-base font-semibold mb-6 sm:mb-8"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Layers className="inline w-4 h-4 mr-2" />
                            Our Technology Solutions
                        </motion.span>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 leading-tight">
                            Innovative Solutions for a{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400">
                                Digital Future
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
                            From revolutionary payment platforms to enterprise software, we build solutions that transform businesses and enhance lives across Africa and beyond.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
                            <a href="#solutions" className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                                Explore Solutions <ArrowRight size={20} />
                            </a>
                            <Link href="/contact">
                                <a className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full text-lg font-bold transition-all border border-white/30 hover:border-white/50 shadow-lg hover:-translate-y-1">
                                    Get Started
                                </a>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-16 sm:mt-20 max-w-5xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        {[
                            { number: "6+", label: "Major Solutions" },
                            { number: "100K+", label: "Users Served" },
                            { number: "20+", label: "Enterprise Clients" },
                            { number: "99.9%", label: "Uptime" }
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center"
                                whileHover={{ scale: 1.05, y: -5 }}
                                transition={{ type: "spring" }}
                            >
                                <div className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat.number}</div>
                                <div className="text-sm sm:text-base text-gray-300">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Solutions Grid */}
            <section id="solutions" className="py-16 sm:py-20 md:py-32 bg-white relative">
                <GridBackground />
                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <div className="text-center mb-12 sm:mb-16 md:mb-20">
                        <motion.h2
                            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            Our Solutions Portfolio
                        </motion.h2>
                        <motion.p
                            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            Comprehensive technology solutions designed to solve real-world problems and drive business growth.
                        </motion.p>
                    </div>

                    <div className="space-y-16 sm:space-y-20 md:space-y-32">
                        {solutions.map((solution, idx) => (
                            <motion.div
                                key={solution.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center`}
                            >
                                {/* Image */}
                                <motion.div
                                    className="w-full lg:w-1/2"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white group">
                                        <img
                                            src={solution.image}
                                            alt={solution.title}
                                            className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                                        <div className={`absolute top-6 left-6 px-4 py-2 rounded-full bg-gradient-to-r ${solution.color} text-white font-bold text-sm shadow-xl`}>
                                            {solution.category}
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Content */}
                                <div className="w-full lg:w-1/2 space-y-6">
                                    <div className={`inline-flex p-4 rounded-2xl ${solution.bg} shadow-lg`}>
                                        <div className="text-gray-900">
                                            {solution.icon}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                                            {solution.title}
                                        </h3>
                                        <p className={`text-lg sm:text-xl font-semibold bg-gradient-to-r ${solution.color} text-transparent bg-clip-text mb-4`}>
                                            {solution.tagline}
                                        </p>
                                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                            {solution.description}
                                        </p>
                                    </div>

                                    {/* Key Features */}
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-3">Key Features</h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {solution.keyFeatures.map((feature, i) => (
                                                <motion.div
                                                    key={i}
                                                    className="flex items-start gap-2"
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.05 }}
                                                >
                                                    <CheckCircle size={18} className="text-green-600 shrink-0 mt-0.5" />
                                                    <span className="text-sm sm:text-base text-gray-700">{feature}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Impact Metrics */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                                        {solution.impact.map((metric, i) => (
                                            <motion.div
                                                key={i}
                                                className={`${solution.bg} p-4 rounded-xl text-center border border-gray-100`}
                                                whileHover={{ scale: 1.05, y: -5 }}
                                            >
                                                <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{metric.metric}</div>
                                                <div className="text-xs sm:text-sm text-gray-600">{metric.label}</div>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Technologies */}
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Technologies</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {solution.technologies.map((tech, i) => (
                                                <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm font-medium">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 sm:py-20 md:py-32 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6">
                    <motion.div
                        className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl sm:rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-16 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8">Ready to Transform Your Business?</h2>
                            <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-8 sm:mb-12 leading-relaxed">
                                Let's discuss which solution is right for you. Our team is ready to help you succeed.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/contact">
                                    <a className="inline-block bg-white text-blue-600 hover:bg-blue-50 px-8 sm:px-12 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                                        Get in Touch
                                    </a>
                                </Link>
                                <Link href="/services">
                                    <a className="inline-block bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-bold transition-all border-2 border-white/30 hover:border-white/50">
                                        View Services
                                    </a>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
