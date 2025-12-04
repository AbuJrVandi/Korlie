import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { MotionImage } from "@/components/ui/motion-image";
import { GeometricBackground } from "@/components/ui/animated-backgrounds";
import heroBg from "@assets/generated_images/inspiring_modern_workspace_with_laptop_and_coffee_for_careers_hero.png";
import setImg from "@assets/generated_images/set.jpeg";

export default function Careers() {
  const jobs = [
    {
      id: "job-1",
      title: "Senior Frontend Developer",
      department: "Engineering",
      location: "Freetown / Remote",
      type: "Full-time",
      description: "We are looking for an experienced Frontend Developer to lead our UI/UX engineering efforts. You will work with React, TypeScript, and Tailwind CSS to build beautiful, responsive interfaces.",
      requirements: ["5+ years of experience with React", "Strong understanding of modern CSS/Tailwind", "Experience with state management libraries", "Eye for design and detail"]
    },
    {
      id: "job-2",
      title: "Backend Engineer (Node.js)",
      department: "Engineering",
      location: "Freetown",
      type: "Full-time",
      description: "Join our backend team to build scalable APIs and microservices. You'll work with Node.js, PostgreSQL, and Cloud infrastructure.",
      requirements: ["3+ years of experience with Node.js", "Experience with SQL databases", "Knowledge of API design principles", "Familiarity with cloud services (AWS/Azure)"]
    },
    {
      id: "job-3",
      title: "Product Manager",
      department: "Product",
      location: "Freetown",
      type: "Full-time",
      description: "Drive the product vision and strategy for our fintech solutions. You'll work closely with engineering, design, and stakeholders.",
      requirements: ["3+ years of product management experience", "Experience in Fintech is a plus", "Strong analytical and communication skills", "Agile methodology experience"]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32 relative overflow-hidden">
        <GeometricBackground />
        <div className="absolute inset-0 z-0">
          <MotionImage
            src={heroBg}
            alt="Careers Background"
            className="w-full min-h-[400px] md:h-full object-contain sm:object-cover opacity-30"
            enableParallax={true}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/80"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Join Our Team
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            At Korlie, we’re not just building software — we’re building the future.
            If you’re passionate about innovation, impact, and creating solutions that change lives, we want you on our team.
          </motion.p>
        </div>
      </section>

      {/* Culture */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">Why Work at Korlie?</h2>
              <ul className="space-y-6">
                {[
                  "Continuous Learning & Development",
                  "Inclusive & Collaborative Culture",
                  "Competitive Compensation & Benefits",
                  "Impactful Work That Matters",
                  "Flexible Work Arrangements"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-xl text-gray-700">
                    <div className="w-3 h-3 rounded-full bg-primary shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-primary/10 rounded-[2rem] transform translate-x-8 translate-y-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              />
              <motion.div
                className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <MotionImage
                  src={setImg}
                  alt="Office Culture"
                  className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-contain sm:object-cover"
                  enableParallax={true}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Open Positions</h2>
            <p className="text-xl text-gray-600">Find your next role at Korlie.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-6">
              {jobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <AccordionItem value={job.id} className="bg-white border border-gray-200 rounded-2xl px-8 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                    <AccordionTrigger className="hover:no-underline py-8">
                      <div className="flex flex-col md:flex-row md:items-center w-full text-left gap-6">
                        <div className="flex-grow">
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">{job.title}</h3>
                          <div className="flex flex-wrap gap-6 text-sm font-medium text-gray-500">
                            <span className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full"><Briefcase size={16} className="text-primary" /> {job.department}</span>
                            <span className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full"><MapPin size={16} className="text-primary" /> {job.location}</span>
                            <span className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full"><Clock size={16} className="text-primary" /> {job.type}</span>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-8 pt-4 border-t border-gray-100 mt-2">
                      <div className="prose prose-lg max-w-none text-gray-600">
                        <p className="mb-6 leading-relaxed">{job.description}</p>
                        <h4 className="font-bold text-gray-900 mb-4">Requirements:</h4>
                        <ul className="list-disc pl-5 space-y-2 mb-8">
                          {job.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                          ))}
                        </ul>
                        <Button className="bg-primary hover:bg-blue-700 text-lg px-8 py-6 rounded-xl">Apply for this Role</Button>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
