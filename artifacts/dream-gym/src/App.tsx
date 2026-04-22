import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  MapPin,
  Clock,
  Phone,
  Instagram,
  Facebook,
  CheckCircle2,
  Star,
  Dumbbell,
  Users,
  Activity,
  HeartPulse,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import logoImg from "@assets/1000489151-removebg-preview_1776835489487.png";
import interiorReception from "@assets/unnamed_(2)_1776835489694.webp";
import interiorPink from "@assets/5Q3A3837.JPG_1776835489753.webp";
import interiorWide from "@assets/unnamed_(1)_1776835489813.webp";
import trainerVibe from "@assets/trainer_vibe.jpg";
import trainerDuo from "@assets/2023-08-14_1776835489905.jpg";
import trainerPullup from "@assets/unnamed_(3)_1776835489924.webp";
import trainingVideo from "@assets/training_video.mp4";

const PHONE_NUMBER = "+91 85928 99335";
const PHONE_TEL = "+918592899335";
const WHATSAPP_NUMBER = "918592899335";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Dream Gym, I'd like to enquire about your membership and free trial. Could you please share more details?"
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
const TEL_URL = `tel:${PHONE_TEL}`;
const INSTAGRAM_URL = "https://www.instagram.com/dreamgymkochi?igsh=eWc0aGpqNHEwdGtk";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Dream+Gym+KP+Vallon+Rd+Kadavanthra+Kochi";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "About", "Services", "Transformations", "Reviews", "Contact"];

  const handleNavClick = (e: React.MouseEvent, link: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToId(link.toLowerCase());
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "Home")}
          className="flex items-center gap-3 min-w-0"
        >
          <img
            src={logoImg}
            alt="Dream Gym"
            className="h-10 w-10 md:h-12 md:w-12 object-contain flex-shrink-0"
          />
          <span className="text-lg md:text-xl font-heading font-black tracking-tighter text-white uppercase hidden sm:inline whitespace-nowrap">
            Dream<span className="text-primary">Gym</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-5">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => handleNavClick(e, link)}
                  className="text-sm font-medium text-gray-300 hover:text-primary transition-colors whitespace-nowrap"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <Button
            onClick={() => scrollToId("contact")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold uppercase tracking-wide rounded-none px-6 whitespace-nowrap"
          >
            Join Now
          </Button>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <ul className="flex flex-col p-6 gap-4">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, link)}
                    className="text-lg font-medium text-gray-300 hover:text-primary transition-colors block"
                  >
                    {link}
                  </a>
                </li>
              ))}
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToId("contact");
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold w-full mt-4 rounded-none"
              >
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
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40 z-10" />
        <img
          src={interiorPink}
          alt="Dream Gym interior"
          className="w-full h-full object-cover object-center opacity-70"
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
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Elite Performance Facility · Kochi
            </span>
          </motion.div>

          <motion.h1
            variants={fadeIn}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-black text-white leading-[1.05] mb-6 uppercase break-words"
          >
            Build Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-600">
              Dream Physique
            </span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-base sm:text-lg md:text-xl text-gray-300 mb-10 max-w-xl font-light"
          >
            Train with Kerala's most dedicated coaches at Dream Gym. State-of-the-art
            equipment, premium atmosphere, and undeniable results.
          </motion.p>

          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={() => scrollToId("contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto w-full sm:w-auto"
            >
              Join Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/20 text-white hover:bg-white/10 text-lg font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto w-full sm:w-auto bg-transparent"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Book Free Trial
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-400 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-px h-10 bg-primary"
        />
      </motion.div>
    </section>
  );
}

function AboutSection() {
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
            <motion.span
              variants={fadeIn}
              className="text-primary font-bold tracking-widest uppercase text-sm"
            >
              About Dream Gym
            </motion.span>
            <motion.h2
              variants={fadeIn}
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mt-3 mb-6 uppercase leading-[1.1]"
            >
              A Spacious, Disciplined <br className="hidden sm:block" />
              <span className="text-primary">Training Ground</span>
            </motion.h2>
            <motion.p
              variants={fadeIn}
              className="text-gray-400 text-lg mb-6 leading-relaxed"
            >
              Dream Gym is Kochi's family fitness centre built for people who take their
              training seriously. A spacious, hygienic floor, premium machines, and coaches
              who actually pay attention — everything you need to push past plateaus and
              build a body you're proud of.
            </motion.p>
            <motion.p
              variants={fadeIn}
              className="text-gray-400 text-lg mb-8 leading-relaxed"
            >
              For <span className="text-primary font-semibold">more than two decades</span>,
              we've been ruling the fitness industry in Kerala — shaping champions,
              transforming everyday people, and setting the standard for what a serious
              training facility should look like.
            </motion.p>

            <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-6">
              <motion.div variants={fadeIn}>
                <div className="text-3xl font-heading font-bold text-primary">25+</div>
                <div className="text-sm text-gray-400 uppercase tracking-widest mt-1">
                  Years Experience
                </div>
              </motion.div>
              <motion.div variants={fadeIn}>
                <div className="text-3xl font-heading font-bold text-primary">8</div>
                <div className="text-sm text-gray-400 uppercase tracking-widest mt-1">
                  Disciplines Offered
                </div>
              </motion.div>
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
              <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 z-0"></div>
              <img
                src={interiorReception}
                alt="Dream Gym reception"
                loading="lazy"
                className="w-full h-full object-cover z-10 relative"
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
    {
      name: "Weight Training",
      icon: <Dumbbell className="w-8 h-8" />,
      desc: "Build strength and muscle mass with premium free weights and machines.",
    },
    {
      name: "Personal Training",
      icon: <Users className="w-8 h-8" />,
      desc: "1-on-1 coaching tailored to your specific body type and fitness goals.",
    },
    {
      name: "CrossFit",
      icon: <Activity className="w-8 h-8" />,
      desc: "High-intensity functional movements for ultimate endurance and power.",
    },
    {
      name: "Body Transformation",
      icon: <HeartPulse className="w-8 h-8" />,
      desc: "Specialized programs combining training, recovery, and nutrition.",
    },
    {
      name: "Zumba",
      icon: <Activity className="w-8 h-8" />,
      desc: "High-energy dance workouts that burn calories and lift your mood.",
    },
    {
      name: "Yoga",
      icon: <HeartPulse className="w-8 h-8" />,
      desc: "Build flexibility, balance, and mental focus through guided practice.",
    },
    {
      name: "Kickboxing",
      icon: <Activity className="w-8 h-8" />,
      desc: "Power, agility, and conditioning through striking-based training.",
    },
    {
      name: "Dietician Support",
      icon: <Users className="w-8 h-8" />,
      desc: "Professional nutritional guidance to fuel workouts and recovery.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase text-sm"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mt-3 mb-6 uppercase leading-[1.1]"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-background border border-border/50 p-8 group hover:border-primary hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 transform translate-x-4 -translate-y-4 group-hover:scale-150 transition-transform duration-500">
                {srv.icon}
              </div>
              <div className="text-primary mb-6">{srv.icon}</div>
              <h3 className="text-lg font-heading font-bold text-white mb-3 uppercase">
                {srv.name}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{srv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransformationsSection() {
  const trainers = [
    {
      img: trainerVibe,
      title: "Your Vibe. Your Tribe.",
      caption: "Dedicated. Disciplined. Relentless.",
    },
    {
      img: trainerPullup,
      title: "Strength Built Here",
      caption: "Hard-earned conditioning, refined under pressure.",
    },
    {
      img: trainerDuo,
      title: "Coaches Who Train",
      caption: "Led by athletes who walk the talk every single day.",
    },
  ];

  return (
    <section id="transformations" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:items-end lg:justify-between mb-16">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-widest uppercase text-sm"
            >
              Transformations
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black mt-3 mb-2 uppercase leading-[1.05]"
            >
              Real Results.
              <br />
              <span className="text-primary">Real People.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-4 sm:gap-8 lg:gap-10"
          >
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary mb-1">
                1000+
              </div>
              <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest">
                Transformations
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary mb-1 flex items-center gap-1">
                4.7
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              </div>
              <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest">
                Rating
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary mb-1">
                160+
              </div>
              <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest">
                Reviews
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainers.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <img
                src={t.img}
                alt={t.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h4 className="text-xl font-heading font-bold text-white mb-1 uppercase">
                  {t.title}
                </h4>
                <p className="text-gray-300 text-sm">{t.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 relative aspect-video w-full overflow-hidden border border-border/50"
        >
          <video
            src={trainingVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">
              Inside Dream Gym
            </span>
            <p className="text-white text-lg md:text-2xl font-heading font-bold uppercase mt-1">
              Where Kerala's serious lifters train.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const highlights = [
    { title: "Dedicated Trainers", desc: "Coaches who track your form, your numbers, and your progress." },
    { title: "Clean & Hygienic", desc: "Sanitised floors, wiped equipment, and a fresh training environment." },
    { title: "Latest Equipment", desc: "Premium machines and free weights maintained to professional standards." },
    { title: "Friendly Environment", desc: "Serious training, supportive community. Beginners are welcomed." },
    { title: "Accessible Location", desc: "Right on KP Vallon Road, Kadavanthra — easy parking, easy access." },
  ];

  return (
    <section className="py-24 bg-card border-y border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mt-3 mb-6 uppercase leading-[1.1]">
              Built For The <span className="text-primary">Committed</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Dream Gym is engineered around five non-negotiables that separate a real
              training facility from a generic fitness center.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="lg:col-span-3 space-y-2"
          >
            {highlights.map((h, idx) => (
              <motion.div
                key={idx}
                variants={fadeIn}
                className="flex items-start gap-5 p-5 border-b border-border/40 hover:bg-background/40 transition-colors"
              >
                <CheckCircle2 className="text-primary w-7 h-7 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold uppercase tracking-wide mb-1">
                    {h.title}
                  </h4>
                  <p className="text-gray-400">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
    {
      name: "Arjun K.",
      text: "Easily the best gym in Kadavanthra. The trainers actually care about your form and progress. Equipment is top-tier.",
    },
    {
      name: "Meera M.",
      text: "Started personal training 3 months ago. The environment is intense at first because everyone works hard, but it's incredibly supportive.",
    },
    {
      name: "Vishnu P.",
      text: "Premium facility, exceptionally clean. Worth every rupee. The heavy lifting section is perfectly equipped.",
    },
    {
      name: "Anjali S.",
      text: "Joined for Zumba and stayed for everything. The vibe is unmatched and the coaches push you the right way.",
    },
    {
      name: "Rohit N.",
      text: "Lost 18 kg in 7 months under their transformation program. Diet plan and coaching were both spot on.",
    },
    {
      name: "Sneha T.",
      text: "Love the yoga classes and the women-friendly atmosphere. Hygiene is taken seriously here.",
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase text-sm"
          >
            Member Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mt-3 uppercase leading-[1.1]"
          >
            Trusted By <span className="text-primary">Kochi</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-card border border-border/40 p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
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
    <section id="contact" className="py-24 bg-card relative border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Visit Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mt-3 mb-8 uppercase leading-[1.1]">
              Find <span className="text-primary">Dream Gym</span>
            </h2>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase">Location</h4>
                  <p className="text-gray-400">
                    KP Vallon Rd, Kadavanthra
                    <br />
                    Kochi, Kerala
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase">Timings</h4>
                  <p className="text-gray-400">
                    Morning: 5:00 AM – 10:00 AM
                    <br />
                    Evening: 4:00 PM – 10:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-white font-bold text-lg mb-1 uppercase">Contact</h4>
                  <a
                    href={TEL_URL}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto"
              >
                <a href={TEL_URL}>
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-green-600 text-green-500 hover:bg-green-600/10 font-bold uppercase tracking-widest px-8 py-6 rounded-none h-auto bg-transparent"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-square md:aspect-auto md:h-full relative overflow-hidden border border-border group"
            >
              <img
                src={interiorWide}
                alt="Dream Gym training floor"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs mb-4">
                  <MapPin className="w-4 h-4" />
                  Open in Maps
                </div>
                <h3 className="font-heading font-bold text-white text-2xl uppercase">
                  Dream Gym
                </h3>
                <p className="text-gray-300">KP Vallon Rd, Kadavanthra, Kochi</p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden border-t border-border/50">
      <div className="absolute inset-0 z-0">
        <img
          src={trainerVibe}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-black mb-8 uppercase max-w-4xl mx-auto leading-[1.05]"
        >
          Your Transformation
          <br />
          <span className="text-primary">Starts Today</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gray-400 text-lg max-w-2xl mx-auto mb-10"
        >
          Walk in for a free trial. Train with the team. Decide for yourself.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-bold uppercase tracking-widest px-10 py-8 rounded-none h-auto"
          >
            <a href={TEL_URL}>Join Now</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 text-lg font-bold uppercase tracking-widest px-10 py-8 rounded-none h-auto bg-transparent"
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Book Free Trial
            </a>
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
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("home");
              }}
              className="flex items-center gap-3 mb-6"
            >
              <img src={logoImg} alt="Dream Gym" className="h-12 w-12 object-contain" />
              <span className="text-xl font-heading font-black tracking-tighter text-white uppercase">
                Dream<span className="text-primary">Gym</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm max-w-sm mb-6">
              Kochi's premier elite performance facility. Serious training for serious results.
            </p>
            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/5 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/5 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white/5 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Transformations", "Reviews", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(link.toLowerCase());
                      }}
                      className="text-gray-400 hover:text-primary transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>KP Vallon Rd, Kadavanthra</li>
              <li>Kochi, Kerala</li>
              <li className="pt-2">
                <a href={TEL_URL} className="text-primary font-medium hover:underline">
                  {PHONE_NUMBER}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-500 font-medium hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Dream Gym Family Fitness Centre. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-green-600 hover:bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-900/40 transition-transform hover:scale-110"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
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
        <WhyChooseSection />
        <ReviewsSection />
        <LocationSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
