import { motion } from "framer-motion";
import { Building, Users, Globe, Award, Zap, Target } from "lucide-react";
import heroBg from "@assets/generated_images/WhatsApp Image 2025-12-03 at 05.26.21.jpeg";
import { MotionImage } from "@/components/ui/motion-image";
import { GradientFlowBackground, GeometricBackground } from "@/components/ui/animated-backgrounds";

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* About Hero */}
      <section className="relative py-32 bg-gray-900 text-white overflow-hidden">
        <GradientFlowBackground />
        <div className="absolute inset-0 z-0">
          <MotionImage
            src={heroBg}
            alt="Office Background"
            className="w-full min-h-[400px] md:h-full object-contain sm:object-cover opacity-40"
            enableParallax={true}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-gray-900/50"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-1 w-20 bg-primary"></div>
                <span className="text-blue-300 font-medium tracking-widest uppercase">About Korlie</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">We Believe that We Can Solve Real Life Challenges Using Technology With <span className="text-primary">Inclusive Approach</span></h1>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl">
                Korlie, a Technology company birthed in Sierra Leone in 2020. We work with our clients to solve their business challenges through innovative digital technologies. Korlie brings a wide range of digital solutions i.e., Data capturing, processing and analysis, visualisation, IoT, and Machine Learning. We involve our clients to understand their needs and design solutions that answer those challenges.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-white relative overflow-hidden">
        <GeometricBackground />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              className="bg-blue-50/50 backdrop-blur-sm p-12 rounded-[2.5rem] border border-blue-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110">
                <Target size={180} className="text-primary" />
              </div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-4">
                  <span className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-blue-500/30"><Target size={28} /></span>
                  Our Mission
                </h2>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Use technology to solve real-life challenges for a better living experience, bringing opportunity closer to every citizen of the world.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="bg-gray-50/50 backdrop-blur-sm p-12 rounded-[2.5rem] border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-15 transition-opacity duration-500 transform group-hover:scale-110">
                <Globe size={180} className="text-gray-900" />
              </div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-4">
                  <span className="w-14 h-14 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-lg shadow-gray-900/30"><Globe size={28} /></span>
                  Our Vision
                </h2>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Enhance the lives and livelihoods of people in ways that bring opportunity to every citizen of the world.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-gray-50 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-20">
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Core Values
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              The principles that guide our decisions and actions every day.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap />, title: "Innovation", desc: "We constantly seek new and better ways to solve problems." },
              { icon: <Users />, title: "Collaboration", desc: "We believe in the power of working together to achieve great things." },
              { icon: <Award />, title: "Excellence", desc: "We strive for the highest quality in everything we do." },
              { icon: <Building />, title: "Integrity", desc: "We conduct our business with honesty and transparency." },
              { icon: <Globe />, title: "Impact", desc: "We focus on creating positive change in our communities." },
              { icon: <Target />, title: "Customer Focus", desc: "We put our customers at the heart of our solutions." }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all"
              >
                <div className="w-14 h-14 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <span className="[&>svg]:w-7 [&>svg]:h-7">{value.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History/Timeline */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-20">
            <div className="md:w-1/3">
              <div className="sticky top-32">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Journey</h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  From a small startup to a regional technology leader, here are the milestones that have defined our path.
                </p>
                <div className="h-2 w-20 bg-primary rounded-full"></div>
              </div>
            </div>

            <div className="md:w-2/3">
              <div className="border-l-2 border-blue-100 pl-10 space-y-16 relative">
                {[
                  { year: "2020", title: "Founded", desc: "Korlie Limited was established in Sierra Leone with a small team of passionate developers." },
                  { year: "2021", title: "First Major Product", desc: "Launched our first enterprise software solution for local businesses." },
                  { year: "2022", title: "Expansion", desc: "Grew our team to 20+ members and moved to a larger office space." },
                  { year: "2023", title: "TenkiPay Launch", desc: "Introduced TenkiPay, revolutionizing digital payments in the region." },
                  { year: "2024", title: "Regional Growth", desc: "Expanded operations to neighboring countries and established key partnerships." },
                  { year: "Present", title: "Continuing Innovation", desc: "Working on cutting-edge AI and mapping solutions for the future." }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    className="relative"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="absolute -left-[49px] top-1 w-6 h-6 rounded-full bg-white border-4 border-primary shadow-md z-10"></div>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                      <span className="inline-block px-4 py-1 rounded-full bg-blue-100 text-primary font-bold text-sm mb-4">{item.year}</span>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600 text-lg">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
