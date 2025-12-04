import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Code, Shield, Smartphone, CheckCircle } from "lucide-react";
import heroBg from "@assets/generated_images/background.jpeg";
import setImg from "@assets/generated_images/jr.jpeg";
import { MotionImage } from "@/components/ui/motion-image";
import { ParticlesBackground, GridBackground } from "@/components/ui/animated-backgrounds";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16 md:pt-20 overflow-hidden bg-gray-900">
        <ParticlesBackground />
        <div className="absolute inset-0 z-0">
          <MotionImage
            src={heroBg}
            alt="Technology Background"
            className="w-full min-h-[400px] md:h-full object-contain sm:object-cover opacity-40"
            enableParallax={true}
            enableScale={true}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/40 to-white/10"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block py-1.5 px-3 sm:px-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 text-xs sm:text-sm font-medium mb-6 sm:mb-8 animate-pulse">
                Innovating for a Better Future
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight mb-6 sm:mb-8 leading-tight drop-shadow-lg px-2">
                Building a Future Where Everyone Is <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Included</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-md px-2">
                We develop digital systems that empower individuals, businesses, and governments. Our solutions ensure that every citizen — regardless of background or location — can fully participate in the digital economy.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center px-4">
                <Link href="/services">
                  <a className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 w-full sm:w-auto">
                    Explore Services <ArrowRight size={20} />
                  </a>
                </Link>
                <Link href="/contact">
                  <a className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-bold transition-all border border-white/30 hover:border-white/50 shadow-lg hover:-translate-y-1 w-full sm:w-auto">
                    Contact Us
                  </a>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
        <GridBackground />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-10 sm:mb-16 md:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">Our Core Services</h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                Comprehensive technology solutions tailored to your business needs.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: <Code size={32} />,
                title: "Software Development",
                desc: "Custom web and mobile applications built with cutting-edge technologies to solve complex business challenges.",
                color: "bg-blue-50 text-blue-600",
                href: "/services/software-development"
              },
              {
                icon: <Smartphone size={32} />,
                title: "Payment Services",
                desc: "Secure and efficient payment processing solutions including our flagship platform, TenkiPay.",
                color: "bg-indigo-50 text-indigo-600",
                href: "/services/payment-services"
              },
              {
                icon: <Shield size={32} />,
                title: "IT Consulting",
                desc: "Strategic technology guidance to help your organization optimize operations and achieve digital transformation.",
                color: "bg-teal-50 text-teal-600",
                href: "/services/it-consulting"
              }
            ].map((service, idx) => (
              <Link href={service.href}>
                <a className="block h-full">
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                    whileHover={{ y: -10 }}
                    className="group p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-white border border-gray-100 hover:border-primary/20 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 relative overflow-hidden h-full flex flex-col"
                  >
                    <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-gradient-to-br from-transparent to-gray-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                    <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl ${service.color} flex items-center justify-center mb-6 sm:mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm`}>
                      {service.icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg flex-grow">
                      {service.desc}
                    </p>
                    <div className="inline-flex items-center text-primary font-bold hover:gap-3 transition-all group-hover:text-blue-700 mt-auto">
                      Learn more <ArrowRight size={18} className="ml-2" />
                    </div>
                  </motion.div>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics / Impact */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gray-900 text-white relative overflow-hidden">
        <ParticlesBackground />
        <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-24 text-center max-w-4xl mx-auto">
            {[
              { number: "4+", label: "Years Experience" },
              { number: "20+", label: "Enterprise Clients" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="p-4 sm:p-6"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: "spring" }}
              >
                <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-3 sm:mb-4">{stat.number}</div>
                <div className="text-blue-200 font-medium text-sm sm:text-base md:text-lg lg:text-xl uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-32 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-12 md:gap-16 lg:gap-20">
            <div className="w-full lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
                  Why Partner with <span className="text-primary">Korlie</span>?
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed">
                  We combine local expertise with global standards to deliver world-class technology solutions. Our commitment to excellence and innovation sets us apart.
                </p>

                <div className="space-y-6 sm:space-y-8">
                  {[
                    { title: "Expert Team", desc: "Highly skilled professionals passionate about technology." },
                    { title: "Client-Centric", desc: "We prioritize your unique business needs and goals." },
                    { title: "Innovation First", desc: "Leveraging the latest tech to solve real-world problems." },
                    { title: "Reliable Support", desc: "Dedicated support to ensure your systems run smoothly." }
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      className="flex gap-4 sm:gap-5"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className="mt-1 flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-100 flex items-center justify-center text-primary">
                        <CheckCircle size={20} className="sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">{item.title}</h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="w-full lg:w-1/2 relative">
              <motion.div
                className="relative z-10 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border-4 sm:border-8 border-white"
                initial={{ opacity: 0, rotate: 5, y: 50 }}
                whileInView={{ opacity: 1, rotate: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
              >
                <MotionImage
                  src={setImg}
                  alt="Team Collaboration"
                  className="w-full object-contain sm:object-cover h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]"
                />
              </motion.div>
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl sm:rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-16 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-900/30"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="relative z-10 max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 tracking-tight">Ready to Transform Your Business?</h2>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-blue-100 mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto px-4">
                Let's build something amazing together. Contact us today for a free consultation.
              </p>
              <Link href="/contact">
                <a className="inline-block bg-white text-primary hover:bg-blue-50 px-8 sm:px-10 md:px-12 py-3 sm:py-4 md:py-5 rounded-full text-base sm:text-lg md:text-xl font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                  Get in Touch
                </a>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
