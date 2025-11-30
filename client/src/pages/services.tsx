import { motion } from "framer-motion";
import { Link } from "wouter";
import { Code, CreditCard, Shield, Server, BarChart, Smartphone, Check } from "lucide-react";
import { GridBackground } from "@/components/ui/animated-backgrounds";
import { MotionImage } from "@/components/ui/motion-image";
import heroBg from "@assets/generated_images/abstract_digital_data_flow_visualization_for_services_hero.png";

export default function Services() {
  const services = [
    {
      id: "software",
      icon: <Code size={40} />,
      title: "Software Development",
      desc: "We build robust, scalable, and secure software solutions tailored to your business needs.",
      features: ["Custom Web Applications", "Mobile App Development", "API Integration", "Legacy System Modernization"],
      color: "bg-blue-50 text-blue-600",
      href: "/services/software-development"
    },
    {
      id: "payments",
      icon: <CreditCard size={40} />,
      title: "Payment Services",
      desc: "Secure and efficient payment processing solutions to streamline your financial transactions.",
      features: ["TenkiPay Integration", "Digital Wallets", "Payment Gateway Setup", "Financial Reporting"],
      color: "bg-indigo-50 text-indigo-600",
      href: "/services/payment-services"
    },
    {
      id: "consulting",
      icon: <BarChart size={40} />,
      title: "IT Consulting",
      desc: "Strategic technology guidance to help your organization optimize operations and achieve growth.",
      features: ["Digital Transformation", "IT Strategy Planning", "Process Automation", "Technology Audit"],
      color: "bg-teal-50 text-teal-600",
      href: "/services/it-consulting"
    },
    {
      id: "security",
      icon: <Shield size={40} />,
      title: "Cyber Security",
      desc: "Protect your digital assets with our comprehensive security solutions and assessments.",
      features: ["Vulnerability Assessments", "Security Audits", "Data Protection", "Compliance Consulting"],
      color: "bg-red-50 text-red-600",
      href: "/services/cyber-security"
    },
    {
      id: "infrastructure",
      icon: <Server size={40} />,
      title: "IT Management",
      desc: "End-to-end management of your IT infrastructure to ensure maximum uptime and performance.",
      features: ["Network Administration", "Cloud Services", "Server Management", "Help Desk Support"],
      color: "bg-purple-50 text-purple-600",
      href: "/services/it-management"
    },
    {
      id: "fintech",
      icon: <Smartphone size={40} />,
      title: "FinTech Platforms",
      desc: "Innovative financial technology solutions driving the future of banking and finance in Africa.",
      features: ["Mobile Banking Apps", "Micro-lending Platforms", "Agency Banking", "Financial Inclusion Tools"],
      color: "bg-orange-50 text-orange-600",
      href: "/services/fintech-solutions"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32 relative overflow-hidden">
        <GridBackground />
        <div className="absolute inset-0 z-0">
          <MotionImage
            src={heroBg}
            alt="Services Background"
            className="w-full h-full object-cover opacity-30"
            enableParallax={true}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            We offer a comprehensive range of technology solutions designed to help your business thrive in the digital age.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Link href={service.href}>
                <a className="block h-full">
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="flex flex-col h-full p-10 rounded-[2rem] bg-white border border-gray-100 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all group"
                  >
                    <div className={`w-20 h-20 rounded-2xl ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm`}>
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">{service.title}</h3>
                    <p className="text-gray-600 mb-8 flex-grow text-lg leading-relaxed">{service.desc}</p>

                    <div className="pt-8 border-t border-gray-50">
                      <ul className="space-y-4 mt-auto">
                        {service.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3 text-gray-700">
                            <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                              <Check size={12} className="text-primary" />
                            </div>
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-[3rem] p-12 md:p-24 shadow-2xl border border-gray-100 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-50"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Need a Custom Solution?</h2>
              <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                We understand that every business is unique. Contact us to discuss your specific requirements and how we can help.
              </p>
              <a href="/contact" className="inline-flex items-center justify-center bg-primary hover:bg-blue-700 text-white px-12 py-5 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                Talk to an Expert
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
