import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Legal() {
  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Legal Information</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Transparency and compliance are at the core of our operations.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <Tabs defaultValue="privacy" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
              <TabsTrigger value="terms">Terms of Service</TabsTrigger>
              <TabsTrigger value="cookies">Cookie Policy</TabsTrigger>
            </TabsList>
            
            <TabsContent value="privacy" className="space-y-6 p-6 bg-gray-50 rounded-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">Privacy Policy</h2>
              <p className="text-sm text-gray-500 mb-4">Last Updated: November 2025</p>
              
              <div className="prose prose-gray max-w-none">
                <h3 className="text-lg font-semibold">1. Introduction</h3>
                <p className="text-gray-600 mb-4">
                  Korlie Limited ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
                </p>
                
                <h3 className="text-lg font-semibold">2. Information We Collect</h3>
                <p className="text-gray-600 mb-4">
                  We may collect information about you in a variety of ways. The information we may collect includes:
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Personal Data: Name, email address, phone number, etc.</li>
                    <li>Derivative Data: IP address, browser type, operating system, etc.</li>
                    <li>Financial Data: Payment method details (processed securely by third parties).</li>
                  </ul>
                </p>
                
                <h3 className="text-lg font-semibold">3. Use of Your Information</h3>
                <p className="text-gray-600 mb-4">
                  Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we use information collected about you via the Site to:
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Create and manage your account.</li>
                    <li>Process your payments and refunds.</li>
                    <li>Send you emails regarding your account or order.</li>
                    <li>Fulfill and manage purchases, orders, payments, and other transactions.</li>
                  </ul>
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="terms" className="space-y-6 p-6 bg-gray-50 rounded-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">Terms of Service</h2>
              <p className="text-sm text-gray-500 mb-4">Last Updated: November 2025</p>
              
              <div className="prose prose-gray max-w-none">
                <h3 className="text-lg font-semibold">1. Agreement to Terms</h3>
                <p className="text-gray-600 mb-4">
                  These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Korlie Limited, concerning your access to and use of the website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.
                </p>
                
                <h3 className="text-lg font-semibold">2. Intellectual Property Rights</h3>
                <p className="text-gray-600 mb-4">
                  Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us.
                </p>
              </div>
            </TabsContent>
            
            <TabsContent value="cookies" className="space-y-6 p-6 bg-gray-50 rounded-xl border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900">Cookie Policy</h2>
              <p className="text-sm text-gray-500 mb-4">Last Updated: November 2025</p>
              
              <div className="prose prose-gray max-w-none">
                <h3 className="text-lg font-semibold">1. Use of Cookies</h3>
                <p className="text-gray-600 mb-4">
                  We use cookies to help customize the Site and improve your experience. For more information on how we use cookies, please refer to our Cookie Policy posted on the Site, which is incorporated into these Terms of Use. By using the Site, you agree to be bound by our Cookie Policy.
                </p>
                
                <h3 className="text-lg font-semibold">2. Types of Cookies</h3>
                <p className="text-gray-600 mb-4">
                  The following types of cookies may be used when you visit the Site:
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>Advertising Cookies</li>
                    <li>Analytics Cookies</li>
                    <li>Our Cookies</li>
                    <li>Personalization Cookies</li>
                    <li>Security Cookies</li>
                    <li>Site Management Cookies</li>
                  </ul>
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
