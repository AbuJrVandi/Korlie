import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail } from "lucide-react";
import member1 from "@assets/generated_images/professional_headshot_of_diverse_african_tech_male_executive.png";
import member2 from "@assets/generated_images/professional_headshot_of_diverse_african_tech_female_executive.png";
import member3 from "@assets/generated_images/professional_headshot_of_diverse_african_male_developer.png";

export default function Team() {
  const team = [
    {
      name: "David Koroma",
      role: "Chief Executive Officer",
      image: member1,
      bio: "Visionary leader with over 15 years of experience in technology and business strategy.",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Sarah Kamara",
      role: "Chief Operating Officer",
      image: member2,
      bio: "Operational excellence expert focused on scaling processes and team efficiency.",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Michael Bangura",
      role: "Head of Engineering",
      image: member3,
      bio: "Full-stack architect passionate about building scalable and secure software systems.",
      social: { linkedin: "#", twitter: "#" }
    },
    // Adding some placeholders to fill the grid
    {
      name: "Fatima Sesay",
      role: "Product Manager",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
      bio: "Product strategist ensuring our solutions meet real user needs and market demands.",
      social: { linkedin: "#" }
    },
    {
      name: "Ibrahim Turay",
      role: "Lead Designer",
      image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1035&q=80",
      bio: "Creative mind behind the user experience and visual identity of our products.",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Aminata Conteh",
      role: "Customer Success Lead",
      image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=986&q=80",
      bio: "Dedicated to ensuring our clients achieve their goals through our technology.",
      social: { linkedin: "#" }
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-20 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/hexellence.png')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Meet Our Team</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The passionate individuals behind Korlie's innovation and success. We are a diverse group of thinkers, makers, and problem solvers.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group text-center"
              >
                <div className="relative w-48 h-48 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-blue-100 scale-95 group-hover:scale-110 transition-transform duration-500"></div>
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full rounded-full object-cover relative z-10 border-4 border-white shadow-xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 mb-6 max-w-sm mx-auto">{member.bio}</p>
                
                <div className="flex justify-center gap-4">
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} className="text-gray-400 hover:text-primary transition-colors">
                      <Linkedin size={20} />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a href={member.social.twitter} className="text-gray-400 hover:text-primary transition-colors">
                      <Twitter size={20} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
