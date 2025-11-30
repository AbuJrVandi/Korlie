import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, Code, CreditCard, Shield, Users, BarChart, Server, Smartphone, Mail, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@/assets/logo/Korlie_Lion_White_Clear.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);
  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const companyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const projectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setServicesOpen(true);
    setCompanyOpen(false);
    setProjectOpen(false);
  };

  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const handleCompanyEnter = () => {
    if (companyTimeoutRef.current) clearTimeout(companyTimeoutRef.current);
    setCompanyOpen(true);
    setServicesOpen(false);
    setProjectOpen(false);
  };

  const handleCompanyLeave = () => {
    companyTimeoutRef.current = setTimeout(() => {
      setCompanyOpen(false);
    }, 150);
  };

  const handleProjectEnter = () => {
    if (projectTimeoutRef.current) clearTimeout(projectTimeoutRef.current);
    setProjectOpen(true);
    setServicesOpen(false);
    setCompanyOpen(false);
  };

  const handleProjectLeave = () => {
    projectTimeoutRef.current = setTimeout(() => {
      setProjectOpen(false);
    }, 150);
  };

  const servicesList = [
    { name: "Software Development", href: "/services/software-development", icon: <Code size={18} className="text-blue-600" />, desc: "Custom apps & platforms" },
    { name: "Payment Services", href: "/services/payment-services", icon: <CreditCard size={18} className="text-indigo-600" />, desc: "Secure transactions" },
    { name: "IT Consulting", href: "/services/it-consulting", icon: <BarChart size={18} className="text-teal-600" />, desc: "Strategic guidance" },
    { name: "Cyber Security", href: "/services/cyber-security", icon: <Shield size={18} className="text-red-600" />, desc: "Protection & compliance" },
    { name: "FinTech Solutions", href: "/services/fintech-solutions", icon: <Smartphone size={18} className="text-orange-600" />, desc: "Financial technology" },
    { name: "IT Management", href: "/services/it-management", icon: <Server size={18} className="text-purple-600" />, desc: "Infrastructure support" },
  ];

  const companyList = [
    { name: "About Us", href: "/about", icon: <Users size={18} />, desc: "Our story & mission" },
    { name: "Our Team", href: "/team", icon: <Users size={18} />, desc: "Meet the leadership" },
    { name: "Careers", href: "/careers", icon: <Users size={18} />, desc: "Join Korlie" },
  ];

  const projectList = [
    { name: "Tenkipay", href: "https://tenkipay.com/", icon: <CreditCard size={18} />, desc: "Payment solutions", external: true },
    { name: "Plus232", href: "/projects/plus232", icon: <Smartphone size={18} />, desc: "Mobile services" },
    { name: "Solution", href: "/projects/solution", icon: <Lightbulb size={18} />, desc: "Custom solutions" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || isOpen ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
        }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative">
        <Link href="/">
          <a className="flex items-center gap-2 group z-50 relative">
            <img
              src={logoImage}
              alt="Korlie Logo"
              className={`h-12 w-auto object-contain transition-all group-hover:scale-105 ${scrolled || isOpen ? "invert" : ""}`}
            />
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleCompanyEnter}
            onMouseLeave={handleCompanyLeave}
          >
            <button className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 ${companyOpen ? 'text-primary bg-blue-50' : 'text-gray-700'}`}>
              Company <ChevronDown size={14} className={`transition-transform duration-200 ${companyOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {companyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden p-2"
                >
                  {companyList.map((item) => (
                    <Link key={item.name} href={item.href}>
                      <a className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                        <div className="mt-0.5 text-gray-500 group-hover:text-primary transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.name}</div>
                          <div className="text-xs text-gray-500">{item.desc}</div>
                        </div>
                      </a>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleServicesEnter}
            onMouseLeave={handleServicesLeave}
          >
            <button className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 ${servicesOpen ? 'text-primary bg-blue-50' : 'text-gray-700'}`}>
              Services <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[600px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden p-6"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {servicesList.map((item) => (
                      <Link key={item.name} href={item.href}>
                        <a className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                          <div className="mt-1 p-2 bg-gray-100 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">
                            {item.icon}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.name}</div>
                            <div className="text-xs text-gray-500 mt-1">{item.desc}</div>
                          </div>
                        </a>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 bg-gray-50 -mx-6 -mb-6 px-6 py-4 flex justify-between items-center">
                    <div className="text-xs text-gray-500">Looking for something custom?</div>
                    <Link href="/contact">
                      <a className="text-xs font-semibold text-primary hover:underline">Contact our sales team &rarr;</a>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Project Dropdown */}
          <div
            className="relative"
            onMouseEnter={handleProjectEnter}
            onMouseLeave={handleProjectLeave}
          >
            <button className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 ${projectOpen ? 'text-primary bg-blue-50' : 'text-gray-700'}`}>
              Project <ChevronDown size={14} className={`transition-transform duration-200 ${projectOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {projectOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden p-2"
                >
                  {projectList.map((item) => (
                    item.external ? (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <div className="mt-0.5 text-gray-500 group-hover:text-primary transition-colors">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.name}</div>
                          <div className="text-xs text-gray-500">{item.desc}</div>
                        </div>
                      </a>
                    ) : (
                      <Link key={item.name} href={item.href}>
                        <a className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                          <div className="mt-0.5 text-gray-500 group-hover:text-primary transition-colors">
                            {item.icon}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.name}</div>
                            <div className="text-xs text-gray-500">{item.desc}</div>
                          </div>
                        </a>
                      </Link>
                    )
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/contact">
            <a className={`px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-gray-100 ${location === '/contact' ? 'text-primary bg-blue-50' : 'text-gray-700'}`}>
              Contact
            </a>
          </Link>
        </div>

        <div className="hidden md:block">
          <a
            href="mailto:info@korlie.com"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
            title="Email Us"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <a
            href="mailto:info@korlie.com"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-primary hover:text-white transition-all duration-300"
          >
            <Mail size={20} />
          </a>
          <button
            className="p-2 text-gray-600 relative z-50"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-white z-40 pt-24 px-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              <Link href="/">
                <a onClick={() => setIsOpen(false)} className="text-2xl font-bold text-gray-900">Home</a>
              </Link>

              <div className="space-y-4">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Company</div>
                {companyList.map(item => (
                  <Link key={item.name} href={item.href}>
                    <a onClick={() => setIsOpen(false)} className="block text-lg font-medium text-gray-800 py-1">{item.name}</a>
                  </Link>
                ))}
              </div>

              <div className="space-y-4">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Services</div>
                {servicesList.map(item => (
                  <Link key={item.name} href={item.href}>
                    <a onClick={() => setIsOpen(false)} className="block text-lg font-medium text-gray-800 py-1">{item.name}</a>
                  </Link>
                ))}
              </div>

              <div className="space-y-4">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Project</div>
                {projectList.map(item => (
                  item.external ? (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="block text-lg font-medium text-gray-800 py-1"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link key={item.name} href={item.href}>
                      <a onClick={() => setIsOpen(false)} className="block text-lg font-medium text-gray-800 py-1">{item.name}</a>
                    </Link>
                  )
                ))}
              </div>

              <Link href="/contact">
                <a onClick={() => setIsOpen(false)} className="text-2xl font-bold text-gray-900">Contact</a>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
