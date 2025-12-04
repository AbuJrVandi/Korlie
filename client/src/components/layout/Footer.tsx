import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";
import logoImage from "@/assets/logo/Korlie_Lion_White_Clear.png";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 md:pt-20 pb-8 md:pb-10">
      <div className="container mx-auto px-6 sm:px-8 lg:px-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-14 mb-10 md:mb-14">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Link href="/">
                <a className="block">
                  <img src={logoImage} alt="Korlie Logo" className="h-12 md:h-14 w-auto hover:opacity-80 transition-opacity" />
                </a>
              </Link>
            </div>
            <p className="text-base md:text-lg text-gray-400 mb-6 leading-relaxed max-w-sm">
              Enhancing lives and livelihoods through innovative technology solutions. Bringing opportunity closer to every citizen of the world.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/korlie-limited/"
                className="w-11 h-11 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-all duration-300 text-white touch-manipulation shadow-sm hover:shadow-md active:scale-95"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://x.com/korlie_limited?s=21"
                className="w-11 h-11 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-all duration-300 text-white touch-manipulation shadow-sm hover:shadow-md active:scale-95"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.facebook.com/share/17g4T7jrpJ/?mibextid=wwXIfr"
                className="w-11 h-11 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-all duration-300 text-white touch-manipulation shadow-sm hover:shadow-md active:scale-95"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/korlielimited?igsh=MTdlcTh3cjNyc3h0eA=="
                className="w-11 h-11 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-all duration-300 text-white touch-manipulation shadow-sm hover:shadow-md active:scale-95"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-5 md:mb-6 text-white">Our Services</h3>
            <ul className="space-y-3.5">
              <li><Link href="/services/it-consulting"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">IT Consulting</a></Link></li>
              <li><Link href="/services/software-development"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">Software Development</a></Link></li>
              <li><Link href="/services/payment-services"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">Payment Services</a></Link></li>
              <li><Link href="/services/cyber-security"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">Cyber Security</a></Link></li>
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-5 md:mb-6 text-white">Company</h3>
            <ul className="space-y-3.5">
              <li><Link href="/about"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">About Us</a></Link></li>
              <li><Link href="/team"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">Our Team</a></Link></li>
              <li><Link href="/careers"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">Careers</a></Link></li>
              <li><Link href="/legal"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">Privacy Policy</a></Link></li>
              <li><Link href="/legal"><a className="text-base text-gray-400 hover:text-primary transition-colors inline-block py-0.5">Terms of Service</a></Link></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-5 md:mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-base text-gray-400">
                <MapPin className="mt-1 text-primary shrink-0" size={20} />
                <span className="leading-relaxed">59 Old Railway Line Wilberforce<br />Freetown, Sierra Leone</span>
              </li>
              <li className="flex items-center gap-3 text-base text-gray-400">
                <Mail className="text-primary shrink-0" size={20} />
                <a href="mailto:info@korlie.com" className="hover:text-primary transition-colors">info@korlie.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-gray-500 text-sm md:text-base text-center md:text-left">
            &copy; {new Date().getFullYear()} Korlie Limited. All rights reserved.
          </p>
          <div className="flex gap-6 md:gap-8 text-sm md:text-base text-gray-500">
            <Link href="/legal"><a className="hover:text-white transition-colors">Privacy</a></Link>
            <Link href="/legal"><a className="hover:text-white transition-colors">Terms</a></Link>
            <Link href="/legal"><a className="hover:text-white transition-colors">Cookies</a></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
