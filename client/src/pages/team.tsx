import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";
import mohamedS from "@/assets/team/Mohamed-Sesay.png";
import cynthia from "@/assets/team/Cynthia-Tsumake.png";
import osman from "@/assets/team/Osman-Kabba.png";
import mmah from "@/assets/team/Mmah-Zombo.png";
import mohamedD from "@/assets/team/Mohamed-Dumbuya.png";
import dugba from "@/assets/team/Dugba-Kenneh.png";
import { ParticlesBackground } from "@/components/ui/animated-backgrounds";
import { MotionImage } from "@/components/ui/motion-image";
import heroBg from "@assets/generated_images/professional_group_of_diverse_business_people_looking_up_for_team_hero.png";

export default function Team() {
  const team = [
    {
      name: "Cynthia Tsumake",
      role: "Managing Director",
      image: cynthia,
      bio: "Responsible for leading the business, guiding technology direction, managing teams, ensuring financial health, and driving innovation.",
      social: { linkedin: "#", email: "cynthia@korlie.com" }
    },
    {
      name: "Dugba Kenneh",
      role: "Chief Technology Officer",
      image: dugba,
      bio: "Responsible for overseeing our technology team, ensuring our systems are secure and efficient.",
      social: { linkedin: "#", email: "dugba@korlie.com" }
    },
    {
      name: "Mohamed Dumbuya",
      role: "Chief Financial Officer",
      image: mohamedD,
      bio: "Responsible for overseeing our financial operations, ensuring our business is profitable, and managing our financial resources.",
      social: { linkedin: "#", twitter: "#", email: "mohamed.dumbuya@korlie.com" }
    },
    {
      name: "M'mah Zombo",
      role: "Lead Software Engineer",
      image: mmah,
      bio: "Responsible for overseeing our software development team, ensuring our systems are secure and efficient.",
      social: { linkedin: "#", email: "mmah@korlie.com" }
    },
    {
      name: "Mohamed Sesay",
      role: "Sales & Marketing Officer",
      image: mohamedS,
      bio: "Responsible for overseeing our sales and marketing team, ensuring our systems are secure and efficient.",
      social: { linkedin: "#", twitter: "#", email: "mohamed.sesay@korlie.com" }
    },
    {
      name: "Osman Kabba",
      role: "Associate Manager",
      image: osman,
      bio: "Responsible for overseeing our associate team, ensuring our systems are secure and efficient.",
      social: { linkedin: "#", twitter: "#", email: "osman@korlie.com" }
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
            The passionate individuals behind Korlie's success. We are a diverse group of thinkers, makers, and problem solvers.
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
