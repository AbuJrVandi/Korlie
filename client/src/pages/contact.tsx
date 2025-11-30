import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import { GridBackground } from "@/components/ui/animated-backgrounds";
import { MotionImage } from "@/components/ui/motion-image";
import heroBg from "@assets/generated_images/global_digital_communication_network_map_for_contact_hero.png";

export default function Contact() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32 relative overflow-hidden">
        <GridBackground />
        <div className="absolute inset-0 z-0">
           <MotionImage 
            src={heroBg} 
            alt="Contact Background" 
            className="w-full h-full object-cover opacity-30"
            enableParallax={true}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Contact Us
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Have a project in mind or want to learn more about our services? We're here to help.
          </motion.p>
        </div>
      </section>

      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 md:p-16 bg-gray-50">
                 <h2 className="text-4xl font-bold text-gray-900 mb-8">Get in Touch</h2>
                 <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                    We'd love to hear from you. Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.
                 </p>
                 
                 <div className="space-y-8">
                    <a href="mailto:info@korlie.com" className="flex items-center gap-6 group p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all">
                      <div className="w-12 h-12 bg-blue-100 text-primary rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <Mail size={24} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Email Us</div>
                        <div className="text-xl font-bold text-gray-900">info@korlie.com</div>
                      </div>
                    </a>
                    
                    <a href="tel:+23276000000" className="flex items-center gap-6 group p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all">
                      <div className="w-12 h-12 bg-blue-100 text-primary rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        <Phone size={24} />
                      </div>
                      <div>
                         <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Call Us</div>
                         <div className="text-xl font-bold text-gray-900">+232 76 000 000</div>
                      </div>
                    </a>
                 </div>
              </div>
              
              <div className="p-12 md:p-16 relative overflow-hidden bg-blue-600 text-white">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                
                <div className="relative z-10 space-y-12">
                   <div className="flex items-start gap-6">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-blue-200 uppercase tracking-wider mb-2">Visit Our Office</div>
                        <div className="text-xl font-bold leading-relaxed">
                          123 Tech Avenue, Smart City<br/>
                          Freetown, Sierra Leone
                        </div>
                      </div>
                   </div>
                   
                   <div className="flex items-start gap-6">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center shrink-0">
                        <Clock size={24} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-blue-200 uppercase tracking-wider mb-2">Business Hours</div>
                        <div className="text-xl font-bold leading-relaxed">
                          Mon - Fri: 9:00 AM - 5:00 PM<br/>
                          Sat: 10:00 AM - 2:00 PM
                        </div>
                      </div>
                   </div>
                   
                   <div className="pt-8 border-t border-white/20">
                     <div className="flex items-center gap-2 mb-4">
                       <Globe size={20} className="text-blue-200" />
                       <span className="font-bold">Connect with us</span>
                     </div>
                     <div className="flex gap-4">
                        {['LinkedIn', 'Twitter', 'Facebook', 'Instagram'].map(social => (
                          <a key={social} href="#" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
                            {social}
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

      {/* Map Placeholder */}
      <section className="h-[500px] bg-gray-200 relative overflow-hidden">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63398.98561892286!2d-13.268876757061732!3d8.465677332884856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf04c3d9c8c0c0f9%3A0x1a0f0c0c0c0c0c0c!2sFreetown%2C%20Sierra%20Leone!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy"
          className="grayscale opacity-80 hover:opacity-100 transition-all duration-500 hover:grayscale-0"
        ></iframe>
      </section>
    </div>
  );
}
