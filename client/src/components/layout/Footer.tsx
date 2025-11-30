import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";
import logoImage from "@/assets/logo/Korlie_Lion_White_Clear.png";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Link href="/">
                <a className="block">
                  <img src={logoImage} alt="Korlie Logo" className="h-12 w-auto hover:opacity-80 transition-opacity" />
                </a>
              </Link>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Enhancing lives and livelihoods through innovative technology solutions. Bringing opportunity closer to every citizen of the world.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/company/korlie-limited/" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Linkedin size={18} />
              </a>
              <a href="https://x.com/korlie_limited?s=21" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Twitter size={18} />
              </a>
              <a href="https://www.facebook.com/share/17g4T7jrpJ/?mibextid=wwXIfr" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/korlielimited?igsh=MTdlcTh3cjNyc3h0eA==" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-4">
              <li><Link href="/services/it-consulting"><a className="text-gray-400 hover:text-primary transition-colors">IT Consulting</a></Link></li>
              <li><Link href="/services/software-development"><a className="text-gray-400 hover:text-primary transition-colors">Software Development</a></Link></li>
              <li><Link href="/services/payment-services"><a className="text-gray-400 hover:text-primary transition-colors">Payment Services</a></Link></li>
              <li><Link href="/services/cyber-security"><a className="text-gray-400 hover:text-primary transition-colors">Cyber Security</a></Link></li>
              <li><Link href="/services/fintech-solutions"><a className="text-gray-400 hover:text-primary transition-colors">FinTech Solutions</a></Link></li>
            </ul>
          </div>

          {/* Legal/Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link href="/about"><a className="text-gray-400 hover:text-primary transition-colors">About Us</a></Link></li>
              <li><Link href="/team"><a className="text-gray-400 hover:text-primary transition-colors">Our Team</a></Link></li>
              <li><Link href="/careers"><a className="text-gray-400 hover:text-primary transition-colors">Careers</a></Link></li>
              <li><Link href="/legal"><a className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</a></Link></li>
              <li><Link href="/legal"><a className="text-gray-400 hover:text-primary transition-colors">Terms of Service</a></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="mt-1 text-primary shrink-0" size={18} />
                <span>59 Old Railway Line Wilberforce<br />Freetown, Sierra Leone</span>
              </li>

              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-primary shrink-0" size={18} />
                <span>info@korlie.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Korlie Limited. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/legal"><a className="hover:text-white transition-colors">Privacy</a></Link>
            <Link href="/legal"><a className="hover:text-white transition-colors">Terms</a></Link>
            <Link href="/legal"><a className="hover:text-white transition-colors">Cookies</a></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
