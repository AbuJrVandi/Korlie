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
    desc: "We build robust, scalable, and secure software solutions tailored to your business needs.",
    longDesc: "Our software development team leverages cutting-edge technologies to create custom solutions that drive business growth. From enterprise resource planning (ERP) systems to customer-facing web applications, we deliver high-quality code that is maintainable, scalable, and secure.",
    features: ["Custom Web Applications", "Mobile App Development", "API Integration", "Legacy System Modernization", "Cloud-Native Solutions", "DevOps & CI/CD"],
    benefits: ["Increased operational efficiency", "Better customer engagement", "Scalable architecture for growth", "Enhanced security posture"]
  },
  "payment-services": {
    title: "Payment Services",
    icon: <CreditCard size={48} />,
    color: "bg-indigo-50 text-indigo-600",
    desc: "Secure and efficient payment processing solutions to streamline your financial transactions.",
    longDesc: "Streamline your financial operations with our comprehensive payment solutions. We specialize in integrating secure payment gateways, developing digital wallets, and creating seamless checkout experiences for your customers.",
    features: ["TenkiPay Integration", "Digital Wallets", "Payment Gateway Setup", "Financial Reporting", "Fraud Detection", "Multi-currency Support"],
    benefits: ["Faster transaction processing", "Reduced fraud risk", "Improved user checkout experience", "Real-time financial insights"]
  },
  "it-consulting": {
    title: "IT Consulting",
    icon: <BarChart size={48} />,
    color: "bg-teal-50 text-teal-600",
    desc: "Strategic technology guidance to help your organization optimize operations and achieve growth.",
    longDesc: "Navigate the complex technology landscape with our expert consulting services. We help organizations align their technology strategy with business goals, optimize processes, and implement digital transformation initiatives.",
    features: ["Digital Transformation", "IT Strategy Planning", "Process Automation", "Technology Audit", "Vendor Management", "Project Management"],
    benefits: ["Aligned IT and business goals", "Cost optimization", "Risk mitigation", "Improved competitive advantage"]
  },
  "cyber-security": {
    title: "Cyber Security",
    icon: <Shield size={48} />,
    color: "bg-red-50 text-red-600",
    desc: "Protect your digital assets with our comprehensive security solutions and assessments.",
    longDesc: "In an increasingly connected world, security is paramount. Our cyber security services help you identify vulnerabilities, protect sensitive data, and ensure compliance with international standards.",
    features: ["Vulnerability Assessments", "Security Audits", "Data Protection", "Compliance Consulting", "Incident Response", "Security Awareness Training"],
    benefits: ["Protected intellectual property", "Regulatory compliance", "Maintained customer trust", "Business continuity"]
  },
  "fintech-solutions": {
    title: "FinTech Platforms",
    icon: <Smartphone size={48} />,
    color: "bg-orange-50 text-orange-600",
    desc: "Innovative financial technology solutions driving the future of banking and finance in Africa.",
    longDesc: "We are at the forefront of the fintech revolution in Africa. Our solutions help financial institutions, startups, and businesses reach the unbanked, provide micro-lending services, and enable digital banking.",
    features: ["Mobile Banking Apps", "Micro-lending Platforms", "Agency Banking", "Financial Inclusion Tools", "KYC/AML Solutions", "Core Banking Integration"],
    benefits: ["Expanded market reach", "Lower cost of service", "Data-driven lending decisions", "Financial inclusion"]
  },
  "it-management": {
    title: "IT Management",
    icon: <Server size={48} />,
    color: "bg-purple-50 text-purple-600",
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
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32 relative overflow-hidden">
        <GridBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <Link href="/services">
            <a className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
              <ArrowLeft size={20} /> Back to Services
            </a>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className={`inline-flex p-4 rounded-2xl ${service.color.replace('text-', 'bg-opacity-10 text-')} bg-white/10 backdrop-blur-md mb-8 border border-white/10`}>
              {service.icon}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">{service.title}</h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">{service.desc}</p>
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
