"use client";

import { motion } from "framer-motion";
import { Scissors, Bath, Heart, MapPin, Phone, Menu, X, Star } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      )}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className={cn("text-2xl font-serif font-bold tracking-tight transition-colors", isScrolled ? "text-primary" : "text-white")}>
            Love<span className="text-accent">2</span>Groom
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {["About", "Services", "Gallery", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={cn(
                "text-sm font-medium tracking-wide hover:text-accent transition-colors",
                isScrolled ? "text-foreground" : "text-white"
              )}>
                {item}
              </a>
            ))}
            <a href="tel:+447917752648" className="bg-accent hover:bg-accent/90 text-white px-6 py-2.5 rounded-full font-medium transition-transform hover:scale-105 active:scale-95 shadow-sm">
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? "text-foreground" : "text-white"} />
            ) : (
              <Menu className={isScrolled ? "text-foreground" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden bg-white border-t mt-4"
          >
            <nav className="flex flex-col p-6 gap-4">
              {["About", "Services", "Gallery", "Contact"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-foreground py-2 border-b border-muted hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
              <a href="tel:+447917752648" className="bg-primary text-white text-center py-3 rounded-full mt-4 font-medium shadow-sm hover:bg-primary/90 transition-colors">
                Call to Book: +44 7917 752648
              </a>
            </nav>
          </motion.div>
        )}
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop" 
              alt="Happy dog after grooming" 
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="container relative z-20 mx-auto px-6 text-center text-white mt-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight text-balance">
                Premium Home Dog Grooming in Ruislip
              </h1>
              <p className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 font-light text-balance">
                Personalized, calm, and professional care for your furry best friend in a stress-free home environment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="tel:+447917752648" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-medium transition-transform hover:scale-105 active:scale-95 shadow-lg w-full sm:w-auto text-center">
                  Call to Book
                </a>
                <a href="#services" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-lg font-medium transition-all w-full sm:w-auto text-center">
                  Our Services
                </a>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative bottom curve */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-background z-20" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 100%)" }} />
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <motion.div 
                className="w-full lg:w-1/2 relative"
                {...fadeIn}
              >
                <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop" 
                    alt="Dog getting a bath" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl" />
                </div>
                {/* Floating badge */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="absolute -bottom-6 -right-6 md:bottom-12 md:-right-8 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-muted"
                >
                  <div className="bg-accent/20 p-3 rounded-full text-accent">
                    <Heart className="w-8 h-8 fill-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">With Love</p>
                    <p className="font-serif text-xl font-bold text-foreground">1-on-1 Care</p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div 
                className="w-full lg:w-1/2"
                {...fadeIn}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">About Love2Groom</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
                  A calm oasis for your pet in Ruislip.
                </h3>
                <div className="space-y-6 text-foreground/80 leading-relaxed text-lg mb-8">
                  <p>
                    Welcome to Love2Groom, a dedicated home-based dog grooming salon located in the heart of Ruislip, London. We believe that grooming shouldn't be a stressful experience for your furry family members.
                  </p>
                  <p>
                    Operating from a calm, quiet, and secure home environment, we provide one-on-one attention without the noise and rush of high-street salons. Your dog receives our undivided attention from start to finish.
                  </p>
                </div>
                <ul className="space-y-4 mb-10">
                  {[
                    "Stress-free, quiet home environment",
                    "One-on-one personalized grooming sessions",
                    "Premium, pet-safe grooming products",
                    "Fully insured and professionally trained"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground">
                      <div className="bg-primary/10 p-1 rounded-full text-primary flex-shrink-0">
                        <Star className="w-4 h-4 fill-primary" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="inline-block bg-foreground hover:bg-foreground/90 text-white px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 active:scale-95 shadow-sm text-center">
                  Visit Us in Ruislip
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-muted">
          <div className="container mx-auto px-6">
            <motion.div 
              className="text-center max-w-2xl mx-auto mb-16"
              {...fadeIn}
            >
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Our Services</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                Pampering from head to paw.
              </h3>
              <p className="text-lg text-foreground/70 text-balance">
                We offer a range of bespoke grooming packages tailored to your dog's breed, coat type, and specific needs.
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
            >
              {/* Service 1 */}
              <motion.div variants={staggerItem} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-black/5 group flex flex-col h-full">
                <div className="bg-secondary/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                  <Bath className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-foreground mb-3">Bath & Brush</h4>
                <p className="text-foreground/70 mb-6 leading-relaxed flex-grow">
                  Perfect for in-between grooms or short-haired breeds. Includes a double wash, blow-dry, thorough brush out, nail clip, and ear clean.
                </p>
              </motion.div>

              {/* Service 2 */}
              <motion.div variants={staggerItem} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-black/5 group relative overflow-hidden flex flex-col h-full">
                <div className="absolute top-0 right-0 bg-accent text-white text-xs font-bold px-3 py-1 rounded-bl-xl z-10">
                  POPULAR
                </div>
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                  <Scissors className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-foreground mb-3">Full Groom</h4>
                <p className="text-foreground/70 mb-6 leading-relaxed flex-grow">
                  The complete works. Includes Bath & Brush services plus a full body haircut styled to your preference or breed standard.
                </p>
              </motion.div>

              {/* Service 3 */}
              <motion.div variants={staggerItem} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-black/5 group flex flex-col h-full">
                <div className="bg-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-foreground mb-3">Puppy Intro</h4>
                <p className="text-foreground/70 mb-6 leading-relaxed flex-grow">
                  A gentle introduction to grooming for puppies up to 6 months. Includes bath, gentle dry, brush, nail trim, and face/paw tidy.
                </p>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="mt-12 text-center"
              {...fadeIn}
              transition={{ delay: 0.6 }}
            >
              <p className="text-foreground/60 italic">Prices vary based on breed, size, coat condition, and dog temperament.</p>
              <p className="mt-2 font-medium text-primary">Contact us for a tailored quote.</p>
            </motion.div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <motion.div 
              className="text-center max-w-2xl mx-auto mb-16"
              {...fadeIn}
            >
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Our Happy Clients</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
                Grooming Gallery
              </h3>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { src: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?q=80&w=2568&auto=format&fit=crop", span: "col-span-2 row-span-2" },
                { src: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=2698&auto=format&fit=crop", span: "col-span-1 row-span-1" },
                { src: "https://images.unsplash.com/photo-1593134257782-e89567b7718a?q=80&w=2670&auto=format&fit=crop", span: "col-span-1 row-span-1" },
                { src: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2535&auto=format&fit=crop", span: "col-span-2 row-span-1" }
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={cn("relative rounded-2xl md:rounded-3xl overflow-hidden group cursor-pointer", img.span)}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={img.src} 
                    alt="Groomed dog" 
                    className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-foreground text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24 mb-16">
            
            {/* Brand */}
            <div>
              <h3 className="text-3xl font-serif font-bold tracking-tight mb-6 text-white">
                Love<span className="text-accent">2</span>Groom
              </h3>
              <p className="text-white/70 leading-relaxed mb-8">
                Providing specialized, one-on-one dog grooming from our calm and welcoming home salon in Ruislip. Your dog's happiness is our priority.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-serif font-bold mb-6 text-white">Get in Touch</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-primary/20 p-2 rounded-lg text-primary mt-1 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Call or WhatsApp</p>
                    <a href="tel:+447917752648" className="text-lg font-medium hover:text-accent transition-colors text-white">+44 7917 752648</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary/20 p-2 rounded-lg text-primary mt-1 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">Location</p>
                    <p className="text-lg font-medium text-white">Ruislip, London<br/>United Kingdom</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h4 className="text-xl font-serif font-bold mb-6 text-white">Opening Hours</h4>
              <ul className="space-y-4 text-white/80">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between pb-2 text-white/50">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
              <div className="mt-8">
                <a href="tel:+447917752648" className="inline-block w-full bg-accent hover:bg-accent/90 text-white text-center py-3 rounded-xl font-medium transition-colors shadow-sm">
                  Book an Appointment
                </a>
              </div>
            </div>

          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-sm">
            <p>&copy; {new Date().getFullYear()} Love2Groom. All rights reserved.</p>
            <p>Designed for dogs with love.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
