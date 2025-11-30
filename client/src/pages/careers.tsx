import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Clock } from "lucide-react";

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
      <section className="bg-gray-900 text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Build the future of technology in Africa with us. We're looking for passionate individuals to help us make a difference.
          </p>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 bg-white">
         <div className="container mx-auto px-4 md:px-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-3xl font-bold mb-6 text-gray-900">Why Work at Korlie?</h2>
               <ul className="space-y-6">
                 {[
                   "Continuous Learning & Development",
                   "Inclusive & Collaborative Culture",
                   "Competitive Compensation & Benefits",
                   "Impactful Work That Matters",
                   "Flexible Work Arrangements"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-lg text-gray-700">
                     <div className="w-2 h-2 rounded-full bg-primary"></div>
                     {item}
                   </li>
                 ))}
               </ul>
             </div>
             <div className="relative">
               <div className="absolute inset-0 bg-primary/10 rounded-2xl transform translate-x-4 translate-y-4"></div>
               <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80" 
                alt="Office Culture" 
                className="rounded-2xl shadow-lg relative z-10"
               />
             </div>
           </div>
         </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Open Positions</h2>
            <p className="text-gray-600">Find your next role at Korlie.</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {jobs.map((job) => (
                <AccordionItem key={job.id} value={job.id} className="bg-white border border-gray-200 rounded-xl px-6 shadow-sm">
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex flex-col md:flex-row md:items-center w-full text-left gap-4">
                      <div className="flex-grow">
                        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1"><Briefcase size={14} /> {job.department}</span>
                          <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pt-2 border-t border-gray-100 mt-2">
                    <div className="prose prose-sm max-w-none text-gray-600">
                      <p className="mb-4">{job.description}</p>
                      <h4 className="font-bold text-gray-900 mb-2">Requirements:</h4>
                      <ul className="list-disc pl-5 space-y-1 mb-6">
                        {job.requirements.map((req, i) => (
                          <li key={i}>{req}</li>
                        ))}
                      </ul>
                      <Button className="bg-primary hover:bg-blue-700">Apply Now</Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
