import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, MapPin, Clock, Phone, Instagram, Facebook, Twitter, CheckCircle2, Star, Dumbbell, Users, Activity, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "About", "Services", "Transformations", "Reviews", "Contact"];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-2xl font-heading font-black tracking-tighter text-white uppercase flex items-center gap-2">
          <Dumbbell className="text-primary w-8 h-8" />
          <span>Dream<span className="text-primary">Gym</span></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {links.map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-sm font-medium text-gray-300 hover:text-primary transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide rounded-none px-6">
            Join Now
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <ul className="flex flex-col p-6 gap-4">
              {links.map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-gray-300 hover:text-primary transition-colors block">
                    {link}
                  </a>
                </li>
              ))}
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold w-full mt-4 rounded-none">
                Join Now
              </Button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        <img 
          src="/images/hero.png" 
          alt="Luxury Gym Interior" 
          className="w-full h-full object-cover object-center opacity-60"
        />
      </div>

      <div className="container relative z-20 mx-auto px-6">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-3xl"
        >
          <motion.div variants={fadeIn} className="flex items-center gap-2 mb-6">
            <div className="h-1 w-12 bg-primary"></div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Elite Performance Facility</span>
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white leading-[1.1] mb-6 uppercase">
            Build Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-600">Dream Physique</span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl font-light">
            Train with Kerala's most dedicated coaches at Dream Gym. State-of-the-art equipment, premium atmosphere, and undeniable results.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto w-full sm:w-auto">
              Join Now
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-lg font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto w-full sm:w-auto bg-transparent">
              Book Free Trial
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  const highlights = [
    "Dedicated Trainers",
    "Clean & Hygienic",
    "Latest Equipment",
    "Friendly Environment",
    "Accessible Location"
  ];

  return (
    <section id="about" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-heading font-bold mb-6 uppercase">
              Why Choose <span className="text-primary">Dream Gym</span>
            </motion.h2>
            <motion.p variants={fadeIn} className="text-gray-400 text-lg mb-8 leading-relaxed">
              We aren't just a place with weights. We are a high-end performance facility designed for those who are serious about their transformation. Located in the heart of Kochi, we provide the ultimate environment for your fitness journey.
            </motion.p>
            
            <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <motion.div key={idx} variants={fadeIn} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                  <span className="text-gray-200 font-medium">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative">
              <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 rounded-none z-0"></div>
              <img 
                src="/images/training.png" 
                alt="Athletes training" 
                className="w-full h-full object-cover z-10 relative grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    { name: "Weight Training", icon: <Dumbbell className="w-8 h-8" />, desc: "Build strength and muscle mass with our premium free weights and machines." },
    { name: "Personal Training", icon: <Users className="w-8 h-8" />, desc: "1-on-1 coaching tailored to your specific body type and fitness goals." },
    { name: "CrossFit", icon: <Activity className="w-8 h-8" />, desc: "High-intensity functional movements for ultimate endurance and power." },
    { name: "Body Transformation", icon: <HeartPulse className="w-8 h-8" />, desc: "Complete specialized programs combining training and nutrition." },
    { name: "Zumba & Yoga", icon: <Activity className="w-8 h-8" />, desc: "Improve flexibility, rhythm, and mental focus with our group classes." },
    { name: "Dietician Support", icon: <Users className="w-8 h-8" />, desc: "Professional nutritional guidance to fuel your workouts and recovery." }
  ];

  return (
    <section id="services" className="py-24 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6 uppercase"
          >
            Elite <span className="text-primary">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Everything you need to sculpt the body you've always wanted, under one roof.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background border border-border/50 p-8 group hover:border-primary transition-colors duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform duration-500">
                {srv.icon}
              </div>
              <div className="text-primary mb-6">{srv.icon}</div>
              <h3 className="text-xl font-heading font-bold text-white mb-4 uppercase">{srv.name}</h3>
              <p className="text-gray-400 leading-relaxed">{srv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransformationsSection() {
  return (
    <section id="transformations" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-end justify-between mb-16">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-heading font-black mb-6 uppercase"
            >
              Real Results.<br/><span className="text-primary">Real People.</span>
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-8"
          >
            <div>
              <div className="text-4xl font-heading font-bold text-primary mb-1">1000+</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Transformations</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-primary mb-1 flex items-center gap-1">
                4.7<Star className="w-6 h-6 fill-current" />
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">160+ Reviews</div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative aspect-square overflow-hidden"
          >
            <img src="/images/transformation1.png" alt="Transformation Before After" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">Rahul's 6-Month Journey</h4>
                <p className="text-gray-300 font-medium">-24kg Body Fat | +8kg Muscle</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative aspect-square overflow-hidden"
          >
            <img src="/images/transformation2.png" alt="Female Transformation" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">Priya's Strength Build</h4>
                <p className="text-gray-300 font-medium">Powerlifting & Conditioning Program</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
    { name: "Arjun K.", text: "Easily the best gym in Kadavanthra. The trainers actually care about your form and progress. Equipment is top-tier." },
    { name: "Meera M.", text: "Started personal training 3 months ago. The environment is intimidating at first because everyone works hard, but it's incredibly supportive." },
    { name: "Vishnu P.", text: "Premium facility, exceptionally clean. Worth every rupee. The heavy lifting section is perfectly equipped." }
  ];

  return (
    <section id="reviews" className="py-24 bg-card border-y border-border/50">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-heading font-bold mb-16 text-center uppercase"
        >
          Member <span className="text-primary">Stories</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background p-8 relative"
            >
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-gray-300 mb-8 italic leading-relaxed">"{review.text}"</p>
              <h4 className="font-bold text-white uppercase tracking-wider">{review.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 uppercase">Find <span className="text-primary">Us</span></h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase">Location</h4>
                  <p className="text-gray-400">KP Vallon Rd, Kadavanthra<br/>Kochi, Kerala 682020</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase">Timings</h4>
                  <p className="text-gray-400">Morning: 5:00 AM – 10:00 AM<br/>Evening: 4:00 PM – 10:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase">Contact</h4>
                  <p className="text-gray-400">+91 98765 43210</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto">
                Call Now
              </Button>
              <Button variant="outline" className="border-green-600 text-green-500 hover:bg-green-600/10 font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto bg-transparent">
                WhatsApp Us
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border p-2"
          >
            {/* Map Placeholder */}
            <div className="w-full h-[400px] bg-muted relative flex items-center justify-center overflow-hidden">
              <img src="/images/equipment.png" alt="Gym Equipment" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale" />
              <div className="relative z-10 text-center p-6 bg-background/90 border border-border backdrop-blur-sm">
                <MapPin className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-xl mb-2">Dream Gym</h3>
                <p className="text-sm text-gray-400">KP Vallon Rd, Kadavanthra</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-black mb-8 uppercase max-w-4xl mx-auto leading-tight"
        >
          Your Transformation <br/><span className="text-primary">Starts Today</span>
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-bold uppercase tracking-widest px-10 py-8 rounded-none h-auto">
            Join Now
          </Button>
          <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-lg font-bold uppercase tracking-widest px-10 py-8 rounded-none h-auto bg-transparent">
            Book Free Trial
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <a href="#" className="text-2xl font-heading font-black tracking-tighter text-white uppercase flex items-center gap-2 mb-6">
              <Dumbbell className="text-primary w-6 h-6" />
              <span>Dream<span className="text-primary">Gym</span></span>
            </a>
            <p className="text-gray-400 text-sm max-w-sm mb-6">
              Kochi's premier elite performance facility. Serious training for serious results.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/5 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/5 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/5 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About Us", "Services", "Transformations", "Contact"].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>KP Vallon Rd, Kadavanthra</li>
              <li>Kochi, Kerala 682020</li>
              <li className="pt-2 text-primary font-medium">+91 98765 43210</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Dream Gym. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TransformationsSection />
        <ReviewsSection />
        <LocationSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
