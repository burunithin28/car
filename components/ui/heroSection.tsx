"use client" // This must be at the very top for client-side functionality
import Link from "next/link"


import React, { useState, useEffect, useRef } from "react"
import {
  Phone, Heart, Users, Clock, Stethoscope, HeartHandshake,
  Truck, Building2, Star, CheckCircle, ArrowRight, Award,
  Moon, Sun, Menu, X, ChevronLeft, ChevronRight, Quote,
  Download, Smartphone, Activity, Zap, Mail, PhoneIcon,
  Play, Calendar, HeartIcon, Brain, Shield // Added Brain and Shield for networkNodes
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import ComingSoonDialog from "@/components/ComingSoonDialog"

import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useTheme } from "@/components/theme-provider"
import doctorPersonImage from "@/public/i.png" 
import { useIsMobile } from "@/hooks/use-mobile"


function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

// Animated Section Component
function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --- Data for CareSaathiNetworkHero part ---
const networkNodes = [

  { icon: Brain, label: "Mental Wellness", angle: 180, delay: 0.8, link: "/mental-wellness" },
  { icon: Heart, label: "2nd Opinions", angle: 240, delay: 1.0, link: "/second-opinion" },
];


// --- Main HomePage Component ---
export default function HomePage() {
  const { theme, setTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [currentPoster, setCurrentPoster] = useState(0)
  
  const [radius, setRadius] = useState(245);

const getRadius = () => {
  if (typeof window !== "undefined") {
    const w = window.innerWidth;
    if (w < 640) return 150;   // mobile
    if (w < 1024) return 180;  // tab
    return 245;                // desktop
  }
  return 245;
};
useEffect(() => {
  setRadius(getRadius());
  const handleResize = () => setRadius(getRadius());
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // These transforms are for the main hero section's background elements (if any are still using them)
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3])

  const backgroundPosters = [
    {
      title: "Emergency Response",
      subtitle: "AI-Powered • Instant Care",
      gradient: "from-red-500 via-red-600 to-orange-500",
      bgImage:
        "linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(251, 146, 60, 0.1) 100%)",
      icon: Truck,
      pattern: "emergency",
    },
    {
      title: "Home Care Services",
      subtitle: "Verified • Compassionate",
      gradient: "from-blue-500 via-blue-600 to-cyan-500",
      bgImage:
        "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)",
      icon: Users,
      pattern: "homecare",
    },
    {
      title: "Expert Consultations",
      subtitle: "Specialists • Video Calls",
      gradient: "from-green-500 via-emerald-600 to-teal-500",
      bgImage:
        "linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(20, 184, 166, 0.1) 100%)",
      icon: Stethoscope,
      pattern: "consultation",
    },
    {
      title: "Emotional Support",
      subtitle: "AI Companion • Peer Care",
      gradient: "from-purple-500 via-violet-600 to-indigo-500",
      bgImage:
        "linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)",
      icon: HeartHandshake,
      pattern: "support",
    },
  ]

  useEffect(() => {
    const posterInterval = setInterval(() => {
      setCurrentPoster((prev) => (prev + 1) % backgroundPosters.length)
    }, 4000)
    return () => clearInterval(posterInterval)
  }, [backgroundPosters.length])


  return (
    <>
      {/* Enhanced Hero Section with Dynamic Background */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 pt-[-10]">

  <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

    {/* LEFT CONTENT */}
    <div className="space-y-8">

      {/* Launch Badge */}
      <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
        🚀 Now Live
      </div>

      {/* Main Heading */}
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900 dark:text-white">
          Trusted Healthcare,
          <span className="block text-blue-600">
            Focused & Personalized
          </span>
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl">
          We are launching with two powerful services designed to bring clarity,
          emotional strength, and medical confidence when you need it most.
        </p>
      </div>

      {/* Quick Trust Indicators */}
      <div className="flex flex-wrap gap-6 text-sm text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-600" />
          Certified Experts
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600" />
          Secure & Private
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-600" />
          24/7 Support
        </div>
      </div>

      {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              
        <Link href="/second-opinion">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-red-500 text-white bg-red-500 hover:bg-red-600 px-8 py-4 text-lg"
          >
            <Shield className="w-5 h-5 mr-2" />
             Get Doctor’s Second Opinion
          </Button>
        </Link>

        <Link href="/mental-wellness">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg shadow-lg"
          >
            <Brain className="w-5 h-5 mr-2" />
            Explore Mental Wellness
          </Button>
        </Link>


      </div>
    </div>

    {/* RIGHT SIDE – SERVICE CARDS */}
          <div className="grid gap-6">
            
              <Link href="/second-opinion">
        <div className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-800 cursor-pointer">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-red-200 flex items-center justify-center">
              <Shield className="w-8 h-8 text-red-500" />
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Doctor’s Second Opinion
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Get expert medical review before surgeries or major treatments.
                Make informed healthcare decisions confidently.
              </p>
              <span className="text-red-500 font-semibold flex items-center gap-2">
                Consult Now
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Mental Wellness Card */}
      <Link href="/mental-wellness">
        <div className="group bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-800 cursor-pointer">
          <div className="flex items-start   gap-6">
            <div className="w-16 h-16 rounded-2xl bg-blue-200 flex items-center justify-center">
              <Brain className="w-8 h-8 text-blue-600" />
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Mental Wellness
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Confidential sessions with experienced mentors to support
                stress, anxiety, overthinking, and emotional wellbeing.
              </p>
              <span className="text-blue-600 font-semibold flex items-center gap-2">
                Book a Session
                <ArrowRight className="w-4 h-4" />
              </span>
                  </div>
                  
          </div>
        </div>
      </Link>


    </div>
  </div>
</section>


         
    </>
  );
}