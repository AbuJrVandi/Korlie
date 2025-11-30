import { motion } from "framer-motion";
import { Code, CreditCard, Shield, Server, BarChart, Smartphone, Check } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "software",
      icon: <Code size={40} />,
      title: "Software Development",
      desc: "We build robust, scalable, and secure software solutions tailored to your business needs.",
      features: ["Custom Web Applications", "Mobile App Development", "API Integration", "Legacy System Modernization"],
      color: "bg-blue-50 text-blue-600"
    },
    {
      id: "payments",
      icon: <CreditCard size={40} />,
      title: "Payment Services",
      desc: "Secure and efficient payment processing solutions to streamline your financial transactions.",
      features: ["TenkiPay Integration", "Digital Wallets", "Payment Gateway Setup", "Financial Reporting"],
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      id: "consulting",
      icon: <BarChart size={40} />,
      title: "IT Consulting",
      desc: "Strategic technology guidance to help your organization optimize operations and achieve growth.",
      features: ["Digital Transformation", "IT Strategy Planning", "Process Automation", "Technology Audit"],
      color: "bg-teal-50 text-teal-600"
    },
    {
      id: "security",
      icon: <Shield size={40} />,
      title: "Cyber Security",
      desc: "Protect your digital assets with our comprehensive security solutions and assessments.",
      features: ["Vulnerability Assessments", "Security Audits", "Data Protection", "Compliance Consulting"],
      color: "bg-red-50 text-red-600"
    },
    {
      id: "infrastructure",
      icon: <Server size={40} />,
      title: "IT Management",
      desc: "End-to-end management of your IT infrastructure to ensure maximum uptime and performance.",
      features: ["Network Administration", "Cloud Services", "Server Management", "Help Desk Support"],
      color: "bg-purple-50 text-purple-600"
    },
    {
      id: "fintech",
      icon: <Smartphone size={40} />,
      title: "FinTech Platforms",
      desc: "Innovative financial technology solutions driving the future of banking and finance in Africa.",
      features: ["Mobile Banking Apps", "Micro-lending Platforms", "Agency Banking", "Financial Inclusion Tools"],
      color: "bg-orange-50 text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We offer a comprehensive range of technology solutions designed to help your business thrive in the digital age.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col h-full p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl hover:shadow-blue-500/5 transition-all group hover:-translate-y-1"
              >
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-8 flex-grow">{service.desc}</p>
                
                <ul className="space-y-3 mt-auto">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-700">
                      <Check size={18} className="text-primary mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Need a Custom Solution?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
            We understand that every business is unique. Contact us to discuss your specific requirements and how we can help.
          </p>
          <a href="/contact" className="inline-flex items-center justify-center bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg hover:shadow-xl">
            Talk to an Expert
          </a>
        </div>
      </section>
    </div>
  );
}
