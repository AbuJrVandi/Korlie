import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import { GridBackground } from "@/components/ui/animated-backgrounds";
import { MotionImage } from "@/components/ui/motion-image";
import heroBg from "@assets/generated_images/global_digital_communication_network_map_for_contact_hero.png";

export default function Contact() {
  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-16 sm:py-20 md:py-24 lg:py-32 relative overflow-hidden">
        <GridBackground />
        <div className="absolute inset-0 z-0">
          <MotionImage
            src={heroBg}
            alt="Contact Background"
            className="w-full min-h-[400px] md:h-full object-contain sm:object-cover opacity-30"
            enableParallax={true}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Contact Us
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            If you have a project, idea, or partnership opportunity, we’re here to listen and bring it to life.
            Let’s talk and explore how we can deliver meaningful solutions for you.
          </motion.p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 lg:py-32 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            className="max-w-5xl mx-auto bg-white rounded-2xl sm:rounded-3xl md:rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 sm:p-10 md:p-12 lg:p-16 bg-gray-50">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 sm:mb-8">Get in Touch</h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-10 sm:mb-12 md:mb-16 leading-relaxed">
                  We'd love to hear from you. Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.
                </p>

                <div className="space-y-6 sm:space-y-8">
                  <a href="mailto:info@korlie.com" className="flex items-center gap-4 sm:gap-6 group p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-200">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-blue-100 text-primary rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Mail size={24} className="sm:w-7 sm:h-7 md:w-8 md:h-8" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Email Us</div>
                      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">info@korlie.com</div>
                    </div>
                  </a>

                  {/* TEMPORARILY DISABLED: Phone Number Section */}
                  {/* <a href="tel:+23276000000" className="flex items-center gap-4 sm:gap-6 group p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-white hover:shadow-sm transition-all">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 text-primary rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Phone size={20} className="sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Call Us</div>
                      <div className="text-lg sm:text-xl font-bold text-gray-900">+232 76 000 000</div>
                    </div>
                  </a> */}
                </div>
              </div>

              <div className="p-8 sm:p-10 md:p-12 lg:p-16 relative overflow-hidden bg-blue-600 text-white">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>

                <div className="relative z-10 space-y-8 sm:space-y-10 md:space-y-12">
                  <a
                    href="https://www.google.com/maps/dir//8.479309,-13.2666411/@8.479419,-13.2666788,210m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 sm:gap-6 group cursor-pointer p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-white/10 transition-all"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-md rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin size={20} className="sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-blue-200 uppercase tracking-wider mb-2">Visit Our Office</div>
                      <div className="text-base sm:text-lg md:text-xl font-bold leading-relaxed">
                        59 Old Railway Line Wilberforce<br />
                        Freetown, Sierra Leone
                      </div>
                      <div className="text-xs sm:text-sm text-blue-200 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to view on Google Maps →
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 sm:gap-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-md rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
                      <Clock size={20} className="sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-blue-200 uppercase tracking-wider mb-2">Business Hours</div>
                      <div className="text-base sm:text-lg md:text-xl font-bold leading-relaxed">
                        Mon - Fri: 9:00 AM - 5:00 PM<br />
                        Sat: 10:00 AM - 2:00 PM
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 sm:pt-8 border-t border-white/20">
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <Globe size={18} className="text-blue-200 sm:w-5 sm:h-5" />
                      <span className="font-bold text-sm sm:text-base">Connect with us</span>
                    </div>
                    <div className="flex flex-wrap gap-2 sm:gap-4">
                      {[
                        { name: 'LinkedIn', href: 'https://www.linkedin.com/company/korlie-limited' },
                        { name: 'Twitter', href: 'https://twitter.com/korlielimited' },
                        { name: 'Facebook', href: 'https://www.facebook.com/korlielimited' },
                        { name: 'Instagram', href: 'https://www.instagram.com/korlielimited?igsh=MTdlcTh3cjNyc3h0eA==' }
                      ].map(social => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs sm:text-sm font-medium transition-colors"
                        >
                          {social.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[300px] sm:h-[400px] md:h-[500px] bg-gray-200 relative overflow-hidden group">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.2836842707654!2d-13.233654824836964!3d8.475555293954362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf04c6b7c8e6e5cb%3A0x5f5e8e5e5e5e5e5e!2s59%20Old%20Railway%20Line%2C%20Freetown%2C%20Sierra%20Leone!5e0!3m2!1sen!2s!4v1701234567890!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale opacity-80 hover:opacity-100 transition-all duration-500 hover:grayscale-0"
        ></iframe>
        <a
          href="https://maps.app.goo.gl/sjMdGF28ScP3SXNc8?g_st=ipc"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-all font-semibold text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100"
        >
          <MapPin size={16} />
          Open in Google Maps
        </a>
      </section>
    </div>
  );
}
