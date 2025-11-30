import { motion } from "framer-motion";
import { Building, Users, Globe, Award, Zap, Target } from "lucide-react";
import heroBg from "@assets/generated_images/modern_bright_corporate_office_abstract_background.png";

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* About Hero */}
      <section className="relative py-24 bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroBg} 
            alt="Office Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-900/80"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Who We Are</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Korlie Limited is a Sierra Leone-based technology company founded in 2020. We are driven by a vision to use technology to enhance lives and livelihoods, bringing opportunity closer to every citizen of the world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-blue-50 p-10 rounded-3xl border border-blue-100 relative overflow-hidden group hover:shadow-lg transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Target size={120} className="text-primary" />
              </div>
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center"><Target size={20} /></span>
                  Our Mission
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Use technology to solve real-life challenges for a better living experience, bringing opportunity closer to every citizen of the world.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 relative overflow-hidden group hover:shadow-lg transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Globe size={120} className="text-gray-900" />
              </div>
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center"><Globe size={20} /></span>
                  Our Vision
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Enhance the lives and livelihoods of people in ways that bring opportunity to every citizen of the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide our decisions and actions every day.
            </p>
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-blue-50 text-primary rounded-lg flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History/Timeline */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
          </div>

          <div className="max-w-3xl mx-auto border-l-2 border-blue-100 pl-8 space-y-12">
            {[
              { year: "2020", title: "Founded", desc: "Korlie Limited was established in Sierra Leone with a small team of passionate developers." },
              { year: "2021", title: "First Major Product", desc: "Launched our first enterprise software solution for local businesses." },
              { year: "2022", title: "Expansion", desc: "Grew our team to 20+ members and moved to a larger office space." },
              { year: "2023", title: "TenkiPay Launch", desc: "Introduced TenkiPay, revolutionizing digital payments in the region." },
              { year: "2024", title: "Regional Growth", desc: "Expanded operations to neighboring countries and established key partnerships." },
              { year: "Present", title: "Continuing Innovation", desc: "Working on cutting-edge AI and mapping solutions for the future." }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                <span className="text-primary font-bold text-lg block mb-1">{item.year}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
