import { motion } from "framer-motion";
import { useRoute } from "wouter";
import { Code, CreditCard, Shield, Server, BarChart, Smartphone, Check, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { GridBackground } from "@/components/ui/animated-backgrounds";

const servicesData = {
  "software-development": {
    title: "Software Development",
    icon: <Code size={48} />,
    color: "bg-blue-50 text-blue-600",
    backgroundImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    desc: "We build robust, scalable, and secure software solutions tailored to your business needs.",
    longDesc: "Our software development team leverages cutting-edge technologies to create custom solutions that drive business growth. From enterprise resource planning (ERP) systems to customer-facing web applications, we deliver high-quality code that is maintainable, scalable, and secure.",
    features: ["Custom Web Applications", "Mobile App Development", "API Integration", "Legacy System Modernization", "Cloud-Native Solutions", "DevOps & CI/CD"],
    benefits: ["Increased operational efficiency", "Better customer engagement", "Scalable architecture for growth", "Enhanced security posture"]
  },
  "payment-services": {
    title: "Payment Services",
    icon: <CreditCard size={48} />,
    color: "bg-indigo-50 text-indigo-600",
    backgroundImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    desc: "Secure and efficient payment processing solutions to streamline your financial transactions.",
    longDesc: "Streamline your financial operations with our comprehensive payment solutions. We specialize in integrating secure payment gateways, developing digital wallets, and creating seamless checkout experiences for your customers.",
    features: ["TenkiPay Integration", "Digital Wallets", "Payment Gateway Setup", "Financial Reporting", "Fraud Detection", "Multi-currency Support"],
    benefits: ["Faster transaction processing", "Reduced fraud risk", "Improved user checkout experience", "Real-time financial insights"]
  },
  "it-consulting": {
    title: "IT Consulting",
    icon: <BarChart size={48} />,
    color: "bg-teal-50 text-teal-600",
    backgroundImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    desc: "Strategic technology guidance to help your organization optimize operations and achieve growth.",
    longDesc: "Navigate the complex technology landscape with our expert consulting services. We help organizations align their technology strategy with business goals, optimize processes, and implement digital transformation initiatives.",
    features: ["Digital Transformation", "IT Strategy Planning", "Process Automation", "Technology Audit", "Vendor Management", "Project Management"],
    benefits: ["Aligned IT and business goals", "Cost optimization", "Risk mitigation", "Improved competitive advantage"]
  },
  "cyber-security": {
    title: "Cyber Security",
    icon: <Shield size={48} />,
    color: "bg-red-50 text-red-600",
    backgroundImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    desc: "Protect your digital assets with our comprehensive security solutions and assessments.",
    longDesc: "In an increasingly connected world, security is paramount. Our cyber security services help you identify vulnerabilities, protect sensitive data, and ensure compliance with international standards.",
    features: ["Vulnerability Assessments", "Security Audits", "Data Protection", "Compliance Consulting", "Incident Response", "Security Awareness Training"],
    benefits: ["Protected intellectual property", "Regulatory compliance", "Maintained customer trust", "Business continuity"]
  },
  "it-management": {
    title: "IT Management",
    icon: <Server size={48} />,
    color: "bg-purple-50 text-purple-600",
    backgroundImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    desc: "End-to-end management of your IT infrastructure to ensure maximum uptime and performance.",
    longDesc: "Focus on your core business while we handle your IT infrastructure. Our managed services ensure your systems are always up, updated, and performing at their best.",
    features: ["Network Administration", "Cloud Services", "Server Management", "Help Desk Support", "Disaster Recovery", "Asset Management"],
    benefits: ["Predictable IT costs", "Minimized downtime", "Access to expert skills", "Proactive maintenance"]
  }
};

export default function ServiceDetail() {
  const [match, params] = useRoute("/services/:slug");
  const slug = params?.slug;
  const service = slug ? servicesData[slug as keyof typeof servicesData] : null;

  if (!service) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Service not found</h1>
        <Link href="/services">
          <a className="text-primary hover:underline">Back to Services</a>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Hero with Background Image */}
      <section className="relative min-h-[500px] sm:min-h-[600px] flex items-center py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={service.backgroundImage}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/70 to-gray-900/90"></div>
          {/* Additional blue tint overlay */}
          <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply"></div>
        </div>

        <GridBackground />

        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-white">
          <Link href="/services">
            <a className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-6 sm:mb-8 transition-colors touch-manipulation">
              <ArrowLeft size={20} /> Back to Services
            </a>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className={`inline-flex p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-md mb-6 sm:mb-8 border border-white/20 shadow-xl`}>
              {service.icon}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight drop-shadow-lg">{service.title}</h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 leading-relaxed drop-shadow-md">{service.desc}</p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Content */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
              <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                {service.longDesc}
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Benefits</h3>
              <ul className="space-y-4 mb-12">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} className="text-green-600" />
                    </div>
                    <span className="text-lg text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-[2.5rem] p-10 border border-gray-100"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">What We Deliver</h3>
              <div className="grid grid-cols-1 gap-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg ${service.color} bg-opacity-10 flex items-center justify-center`}>
                      <Check size={18} className={service.color.split(' ')[1]} />
                    </div>
                    <span className="font-semibold text-gray-800">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4">Ready to get started?</h4>
                <Link href="/contact">
                  <a className="block w-full bg-primary hover:bg-blue-700 text-white text-center py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl">
                    Discuss Your Project
                  </a>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
