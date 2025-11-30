import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Code, Shield, Smartphone, CheckCircle, Globe, Users } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_blue_technology_network_background_for_hero_section.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gray-50">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Technology Background" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/90"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-primary text-sm font-medium mb-6 border border-blue-100">
                Innovating for a Better Future
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-6 leading-tight">
                Enhancing Lives Through <span className="text-gradient">Technology</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                We build digital solutions that bring opportunity closer to every citizen of the world. From fintech to enterprise software, we are shaping the future of Africa's digital landscape.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/services">
                  <a className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-1">
                    Explore Services <ArrowRight size={20} />
                  </a>
                </Link>
                <Link href="/contact">
                  <a className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full text-lg font-medium transition-all border border-gray-200 shadow-lg hover:shadow-xl hover:-translate-y-1">
                    Contact Us
                  </a>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "0s" }}></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Code size={32} />,
                title: "Software Development",
                desc: "Custom web and mobile applications built with cutting-edge technologies to solve complex business challenges.",
                color: "bg-blue-50 text-blue-600"
              },
              {
                icon: <Smartphone size={32} />,
                title: "Payment Services",
                desc: "Secure and efficient payment processing solutions including our flagship platform, TenkiPay.",
                color: "bg-indigo-50 text-indigo-600"
              },
              {
                icon: <Shield size={32} />,
                title: "IT Consulting",
                desc: "Strategic technology guidance to help your organization optimize operations and achieve digital transformation.",
                color: "bg-teal-50 text-teal-600"
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 rounded-2xl bg-white border border-gray-100 hover:border-primary/20 shadow-lg shadow-gray-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all"
              >
                <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <Link href="/services">
                  <a className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all group-hover:text-blue-700">
                    Learn more <ArrowRight size={16} className="ml-1" />
                  </a>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics / Impact */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/20"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "4+", label: "Years Experience" },
              { number: "50+", label: "Team Members" },
              { number: "100K+", label: "Active Users" },
              { number: "20+", label: "Enterprise Clients" }
            ].map((stat, idx) => (
              <div key={idx} className="p-4">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Partner with Korlie?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We combine local expertise with global standards to deliver world-class technology solutions. Our commitment to excellence and innovation sets us apart.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Expert Team", desc: "Highly skilled professionals passionate about technology." },
                  { title: "Client-Centric", desc: "We prioritize your unique business needs and goals." },
                  { title: "Innovation First", desc: "Leveraging the latest tech to solve real-world problems." },
                  { title: "Reliable Support", desc: "Dedicated support to ensure your systems run smoothly." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="w-full md:w-1/2 relative">
              <div className="relative z-10 bg-white p-2 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                 <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Team Collaboration" 
                  className="rounded-xl w-full object-cover h-96"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-primary rounded-3xl p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
              <p className="text-xl text-blue-100 mb-10">
                Let's build something amazing together. Contact us today for a free consultation.
              </p>
              <Link href="/contact">
                <a className="inline-block bg-white text-primary hover:bg-gray-100 px-10 py-4 rounded-full text-lg font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                  Get in Touch
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
