import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { GradientFlowBackground } from "@/components/ui/animated-backgrounds";

export default function Legal() {
  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gray-900 text-white py-24 relative overflow-hidden">
        <GradientFlowBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/80"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Legal Information
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Transparency and compliance are at the core of our operations.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <Tabs defaultValue="privacy" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12 p-1 bg-gray-100 rounded-2xl">
              <TabsTrigger value="privacy" className="rounded-xl text-base py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm">Privacy Policy</TabsTrigger>
              <TabsTrigger value="terms" className="rounded-xl text-base py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm">Terms of Service</TabsTrigger>
              <TabsTrigger value="cookies" className="rounded-xl text-base py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm">Cookie Policy</TabsTrigger>
            </TabsList>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <TabsContent value="privacy" className="space-y-8 p-10 bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-gray-900">Privacy Policy</h2>
                  <span className="px-4 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-100">Active</span>
                </div>
                <p className="text-sm text-gray-500 mb-8">Last Updated: November 2025</p>
                
                <div className="prose prose-lg prose-gray max-w-none">
                  <h3 className="text-xl font-bold text-gray-900">1. Introduction</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Korlie Limited ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
                  </p>
                  
                  <h3 className="text-xl font-bold text-gray-900">2. Information We Collect</h3>
                  <p className="text-gray-600 mb-4">
                    We may collect information about you in a variety of ways. The information we may collect includes:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
                    <li><strong className="text-gray-800">Personal Data:</strong> Name, email address, phone number, etc.</li>
                    <li><strong className="text-gray-800">Derivative Data:</strong> IP address, browser type, operating system, etc.</li>
                    <li><strong className="text-gray-800">Financial Data:</strong> Payment method details (processed securely by third parties).</li>
                  </ul>
                  
                  <h3 className="text-xl font-bold text-gray-900">3. Use of Your Information</h3>
                  <p className="text-gray-600 mb-4">
                    Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we use information collected about you via the Site to:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
                    <li>Create and manage your account.</li>
                    <li>Process your payments and refunds.</li>
                    <li>Send you emails regarding your account or order.</li>
                    <li>Fulfill and manage purchases, orders, payments, and other transactions.</li>
                  </ul>
                </div>
              </TabsContent>
              
              <TabsContent value="terms" className="space-y-8 p-10 bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100">
                <h2 className="text-3xl font-bold text-gray-900">Terms of Service</h2>
                <p className="text-sm text-gray-500 mb-8">Last Updated: November 2025</p>
                
                <div className="prose prose-lg prose-gray max-w-none">
                  <h3 className="text-xl font-bold text-gray-900">1. Agreement to Terms</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Korlie Limited, concerning your access to and use of the website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.
                  </p>
                  
                  <h3 className="text-xl font-bold text-gray-900">2. Intellectual Property Rights</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us.
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="cookies" className="space-y-8 p-10 bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100">
                <h2 className="text-3xl font-bold text-gray-900">Cookie Policy</h2>
                <p className="text-sm text-gray-500 mb-8">Last Updated: November 2025</p>
                
                <div className="prose prose-lg prose-gray max-w-none">
                  <h3 className="text-xl font-bold text-gray-900">1. Use of Cookies</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We use cookies to help customize the Site and improve your experience. For more information on how we use cookies, please refer to our Cookie Policy posted on the Site, which is incorporated into these Terms of Use. By using the Site, you agree to be bound by our Cookie Policy.
                  </p>
                  
                  <h3 className="text-xl font-bold text-gray-900">2. Types of Cookies</h3>
                  <p className="text-gray-600 mb-4">
                    The following types of cookies may be used when you visit the Site:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
                    <li><strong className="text-gray-800">Advertising Cookies:</strong> Placed by advertisers and ad servers.</li>
                    <li><strong className="text-gray-800">Analytics Cookies:</strong> Monitor how users reached the Site.</li>
                    <li><strong className="text-gray-800">Our Cookies:</strong> "First-party cookies", can be permanent or temporary.</li>
                    <li><strong className="text-gray-800">Personalization Cookies:</strong> Recognize repeat visitors.</li>
                    <li><strong className="text-gray-800">Security Cookies:</strong> Help identify security risks.</li>
                    <li><strong className="text-gray-800">Site Management Cookies:</strong> Maintain your identity or session.</li>
                  </ul>
                </div>
              </TabsContent>
            </motion.div>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
