import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";
import member1 from "@assets/generated_images/professional_headshot_of_diverse_african_tech_male_executive.png";
import member2 from "@assets/generated_images/professional_headshot_of_diverse_african_tech_female_executive.png";
import member3 from "@assets/generated_images/professional_headshot_of_diverse_african_male_developer.png";
import { ParticlesBackground } from "@/components/ui/animated-backgrounds";
import { MotionImage } from "@/components/ui/motion-image";
import heroBg from "@assets/generated_images/professional_group_of_diverse_business_people_looking_up_for_team_hero.png";

export default function Team() {
  const team = [
    {
      name: "David Koroma",
      role: "Chief Executive Officer",
      image: member1,
      bio: "Visionary leader with over 15 years of experience in technology and business strategy.",
      social: { linkedin: "#", twitter: "#", email: "david@korlie.com" }
    },
    {
      name: "Sarah Kamara",
      role: "Chief Operating Officer",
      image: member2,
      bio: "Operational excellence expert focused on scaling processes and team efficiency.",
      social: { linkedin: "#", twitter: "#", email: "sarah@korlie.com" }
    },
    {
      name: "Michael Bangura",
      role: "Head of Engineering",
      image: member3,
      bio: "Full-stack architect passionate about building scalable and secure software systems.",
      social: { linkedin: "#", twitter: "#", email: "michael@korlie.com" }
    },
    {
      name: "Fatima Sesay",
      role: "Product Manager",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
      bio: "Product strategist ensuring our solutions meet real user needs and market demands.",
      social: { linkedin: "#", email: "fatima@korlie.com" }
    },
    {
      name: "Ibrahim Turay",
      role: "Lead Designer",
      image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1035&q=80",
      bio: "Creative mind behind the user experience and visual identity of our products.",
      social: { linkedin: "#", twitter: "#", email: "ibrahim@korlie.com" }
    },
    {
      name: "Aminata Conteh",
      role: "Customer Success Lead",
      image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=986&q=80",
      bio: "Dedicated to ensuring our clients achieve their goals through our technology.",
      social: { linkedin: "#", email: "aminata@korlie.com" }
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32 relative overflow-hidden">
         <ParticlesBackground />
         <div className="absolute inset-0 z-0">
            <MotionImage 
              src={heroBg} 
              alt="Team Background" 
              className="w-full h-full object-cover opacity-30"
              enableParallax={true}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/95"></div>
         </div>
         
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Meet Our Team
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            The passionate individuals behind Korlie's innovation and success. We are a diverse group of thinkers, makers, and problem solvers.
          </motion.p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-500 border border-gray-100"
              >
                <div className="h-80 overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                   <MotionImage 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Social Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-6 flex justify-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20">
                    {member.social.linkedin && (
                      <a href={member.social.linkedin} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all">
                        <Linkedin size={18} />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a href={member.social.twitter} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all">
                        <Twitter size={18} />
                      </a>
                    )}
                    {member.social.email && (
                      <a href={`mailto:${member.social.email}`} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all">
                        <Mail size={18} />
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="p-8 relative">
                  <div className="absolute -top-8 right-8 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:rotate-12 transition-transform duration-500 z-20">
                     <ArrowUpRight size={28} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-4 uppercase tracking-wide text-sm">{member.role}</p>
                  <p className="text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
