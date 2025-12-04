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
                  <span className="px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">Active</span>
                </div>

                <p className="text-sm text-gray-500 mb-8">Last Updated: November 2025</p>

                <div className="prose prose-lg prose-gray max-w-none">

                  <h3 className="text-xl font-bold text-gray-900">1. Introduction</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    This Privacy Policy explains how Korlie Limited (“we”, “us”, “our”) collects, uses,
                    shares, and protects your personal information when you use our website www.korlie.com
                    (“the Website”) and related services. By accessing or using our Website, you agree to
                    this Privacy Policy.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">2. Information We Collect</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We may collect information that you voluntarily provide, such as your name, email
                    address, contact details, and messages submitted through forms. We may also collect
                    technical information including IP address, browser type, device identifiers, and
                    browsing behavior through cookies and analytics tools.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">3. Use of Information</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We use your information to operate and improve the Website, respond to inquiries,
                    provide services, ensure security, comply with legal requirements, and enhance
                    user experience.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">4. Cookies</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Our Website uses cookies to improve functionality and analyze website traffic.
                    You may control cookies through your browser settings, but disabling them may
                    affect performance.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">5. Data Sharing</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We do not sell or rent your data. We may share your information with trusted
                    service providers who assist in operating the Website or where required by law.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">6. Data Security</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We implement reasonable technical and organizational measures to protect your
                    data from unauthorized access, misuse, or loss. However, no online platform
                    is 100% secure.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">7. Third-Party Links</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    The Website may contain links to third-party websites. We are not responsible
                    for their privacy practices and encourage you to review their privacy policies.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">8. Your Rights</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    You may request access, correction, or deletion of your personal information
                    where permitted by law.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">9. Changes to This Policy</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We may update this Privacy Policy periodically. Continued use of the Website
                    means acceptance of the updated policy.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">10. Contact Us</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    If you have questions about this Privacy Policy, contact us at {" "}
                    <a href="mailto:info@korlie.com" className="text-blue-600 underline">info@korlie.com</a>
                  </p>

                </div>

              </TabsContent>

              <TabsContent value="terms" className="space-y-8 p-10 bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-gray-900">Terms of Service</h2>
                  <span className="px-4 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-100">Active</span>
                </div>

                <p className="text-sm text-gray-500 mb-8">Last Updated: November 2025</p>

                <div className="prose prose-lg prose-gray max-w-none">

                  <h3 className="text-xl font-bold text-gray-900">1. Introduction</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    In these Terms of Use, “you”, “your”, or similar expressions refer to any user of this Website.
                    “We”, “us”, or “our” refers to Korlie Limited. This Website, www.korlie.com, is operated by
                    Korlie Limited, registered in Sierra Leone under company number SL080420KORLI07705 with
                    registered office at 5 Brima’s Drive, Kebbie Town, Bo. TIN: 1000293572.
                    By using this Website, you agree to these Terms of Use. If you do not agree, please stop using
                    the Website immediately.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">2. Other Applicable Terms</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    These Terms of Use should be read together with our Privacy Policy and Cookie Policy.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">3. Changes to These Terms</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We may update these terms at any time. Continued use of the Website means you accept
                    the updated terms.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">4. Changes to the Website</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We may update or modify the Website at any time. We do not guarantee that the Website
                    will always be available.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">5. Intellectual Property Rights</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    All content on this Website is protected by copyright and intellectual property rights
                    owned by us or our partners. You may download or print material for personal use only.
                    You must not use the content for commercial purposes without permission.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">6. External Links</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    The Website may contain links to external websites. We are not responsible for their
                    content, accuracy, or privacy practices.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">7. Viruses and Misuse</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We do not guarantee the Website is free from viruses. You must not misuse the Website
                    by introducing harmful code or attempting unauthorized access. Such actions may be a
                    criminal offense under The Cybercrime Act, 2020.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">8. Limitation of Liability</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    To the fullest extent permitted by law, we exclude liability arising from your use
                    of the Website except in cases involving death or personal injury caused by negligence.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">9. Governing Law</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    These Terms are governed by the laws of Sierra Leone. Any disputes fall under the
                    non-exclusive jurisdiction of Sierra Leone courts.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">10. Contact Us</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    If you have questions about these Terms, contact us at {" "}
                    <a href="mailto:info@korlie.com" className="text-blue-600 underline">info@korlie.com</a>
                  </p>

                </div>

              </TabsContent>

              <TabsContent value="cookies" className="space-y-8 p-10 bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-gray-900">Cookie Policy</h2>
                  <span className="px-4 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-100">Active</span>
                </div>

                <p className="text-sm text-gray-500 mb-8">Last Updated: November 2025</p>

                <div className="prose prose-lg prose-gray max-w-none">

                  <h3 className="text-xl font-bold text-gray-900">1. Introduction</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    This Cookie Policy explains how Korlie Limited (“we”, “us”, or “our”) uses cookies and similar
                    tracking technologies when you visit our Website www.korlie.com (the “Website”).
                    By continuing to browse the Website, you agree to our use of cookies as outlined in this policy.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">2. What Are Cookies?</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Cookies are small text files placed on your device when you access a website. They enable the Website
                    to recognize your device and store certain information about your preferences or actions.
                    Cookies help us improve your browsing experience and deliver a more personalized service.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">3. Types of Cookies We Use</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We use the following categories of cookies:
                  </p>

                  <ul className="list-disc pl-6 mb-6 text-gray-600 leading-relaxed">
                    <li><strong>Strictly Necessary Cookies:</strong> These are required for basic website functionality and security. They cannot be turned off.</li>
                    <li><strong>Performance Cookies:</strong> These help us analyze how visitors use the Website so we can improve performance.</li>
                    <li><strong>Functional Cookies:</strong> These allow the Website to remember your preferences such as language or region.</li>
                    <li><strong>Targeting/Advertising Cookies:</strong> These cookies track browsing habits to deliver relevant content or ads.</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900">4. Third-Party Cookies</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Some cookies are placed by third-party services we use, including analytics providers such as
                    Google Analytics. These third parties may collect data about your online activities over time
                    and across different websites. We do not control how third parties use their cookies and encourage
                    you to review their privacy policies.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">5. Why We Use Cookies</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We use cookies for the following purposes:
                  </p>

                  <ul className="list-disc pl-6 mb-6 text-gray-600 leading-relaxed">
                    <li>To ensure the Website functions properly</li>
                    <li>To improve your browsing experience</li>
                    <li>To analyze Website usage and performance</li>
                    <li>To remember your preferences and settings</li>
                    <li>To show relevant marketing and advertising</li>
                  </ul>

                  <h3 className="text-xl font-bold text-gray-900">6. Managing Your Cookie Preferences</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    You can manage or disable cookies at any time through your browser settings. Please note that
                    disabling certain cookies may affect the functionality or features of the Website.
                    For more details, consult your browser’s help section.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">7. Data Collected Through Cookies</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Cookies may collect information such as your IP address, browser type, device information,
                    pages viewed, and time spent on the Website. This information helps us optimize our
                    performance and user experience.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">8. Updates to This Cookie Policy</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    We may update this Cookie Policy from time to time. Any changes will be posted on this page
                    with an updated “Last Updated” date. Your continued use of the Website indicates your acceptance
                    of the updated policy.
                  </p>

                  <h3 className="text-xl font-bold text-gray-900">9. Contact Us</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    If you have any questions or concerns about this Cookie Policy, please contact us at {" "}
                    <a href="mailto:info@korlie.com" className="text-blue-600 underline">info@korlie.com</a>
                  </p>

                </div>

              </TabsContent>
            </motion.div>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
