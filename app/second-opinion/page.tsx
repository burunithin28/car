"use client";

import Navbar from "@/components/custom/navbar";
import Carousel from "@/components/custom/Carousel";
import ReviewForm from "@/components/custom/ReviewForm";

import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  UserCheck,
  Star,
  Heart,
  Quote,
  FileText,
  Stethoscope,
  ShieldCheck,
} from "lucide-react";

export default function DoctorSecondOpinionDashboard() {
  const handleBookSession = () => {
    window.location.href = "/doctor/signup";
  };

  return (
    <div>
      <Navbar />

      <main className="mt-16">
        {/* HERO */}
     <Carousel
  buttonText="🩺 Consult Doctor"
  redirectTo="/signup"
/>


        {/* HOW IT WORKS */}
        <section className="py-16 px-4 bg-gradient-to-b from-white to-blue-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Get a Trusted Medical Second Opinion
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Upload your reports and receive professional medical guidance
                from verified doctors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <HorizontalCard
                number="1"
                title="Upload Reports"
                subtitle="Secure & Confidential"
                description="Upload prescriptions, lab reports, scans or medical history."
                icon={<FileText className="w-7 h-7" />}
                color="blue"
              />

              <HorizontalCard
                number="2"
                title="Choose Specialty"
                subtitle="Expert Matching"
                description="Select relevant medical specialty and consultation mode."
                icon={<Stethoscope className="w-7 h-7" />}
                color="purple"
              />

              <HorizontalCard
                number="3"
                title="Confirm & Pay"
                subtitle="Safe & Secure"
                description="Complete payment to confirm your doctor consultation."
                icon={<CreditCard className="w-7 h-7" />}
                color="pink"
              />

              <HorizontalCard
                number="4"
                title="Doctor Review"
                subtitle="Professional Advice"
                description="Receive detailed second opinion and treatment clarity."
                icon={<UserCheck className="w-7 h-7" />}
                color="teal"
              />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur rounded-full mb-4">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Verified Medical Experts
                </span>
              </div>

              <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                Trusted by Thousands of Patients
              </h2>

              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Real stories from patients who found clarity and confidence
                through our doctor consultations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <TestimonialCard
                name="Ananya"
                avatar="A"
                message="The second opinion helped me avoid unnecessary surgery. Extremely professional service."
                doctor="Dr. Mehra"
                rating={5}
                category="Cardiology"
                color="blue"
              />

              <TestimonialCard
                name="Rahul"
                avatar="R"
                message="Got clarity on my diagnosis within 24 hours. Highly recommend this service."
                doctor="Dr. Kapoor"
                rating={4.9}
                category="Orthopedics"
                color="purple"
              />

              <TestimonialCard
                name="Sneha"
                avatar="S"
                message="Very detailed report review and easy video consultation."
                doctor="Dr. Iyer"
                rating={5}
                category="Neurology"
                color="teal"
              />
            </div>

            {/* Stats */}
            <div className="bg-white/70 backdrop-blur rounded-3xl p-8 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="text-3xl font-bold text-blue-600">
                    5,000+
                  </div>
                  <div className="text-sm text-gray-600">
                    Reports Reviewed
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600">
                    4.9/5
                  </div>
                  <div className="text-sm text-gray-600">Patient Rating</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">
                    98%
                  </div>
                  <div className="text-sm text-gray-600">
                    Treatment Satisfaction
                  </div>
                </div>
              </div>

              <button
                onClick={handleBookSession}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all text-sm font-medium"
              >
                Consult a Doctor Now
              </button>
            </div>
          </div>
        </section>

        {/* REVIEW FORM */}
        <section className="py-16 px-4 bg-gradient-to-b from-pink-50 to-white">
          <div className="max-w-7xl mx-auto">
            <ReviewForm onSubmit={(review) => console.log(review)} />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 text-white">
          {/* Main Footer Content */}
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              {/* About Section */}
              <div>
                <h3 className="text-xl font-bold mb-4">CareSaathi</h3>
                <p className="text-purple-200 text-sm leading-relaxed mb-4">
                  Your trusted companion for mental wellness. We connect you
                  with experienced mentors who care.
                </p>
                <div className="flex items-center gap-2 text-sm text-purple-200">
                  <Heart className="w-4 h-4 fill-red-400 text-red-400" />
                  <span>Made with love for India's families</span>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Our Mentors
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Blog
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      FAQs
                    </a>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Support</h4>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Terms and Conditions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      Refund Policy
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-purple-200 text-sm">
                    <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>support@caresaathi.com</span>
                  </li>
                  <li className="flex items-start gap-2 text-purple-200 text-sm">
                    <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>+91 1800-XXX-XXXX</span>
                  </li>
                  <li className="flex items-start gap-2 text-purple-200 text-sm">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>Mumbai, Maharashtra, India</span>
                  </li>
                </ul>

                {/* Social Links */}
                <div className="mt-6">
                  <p className="text-sm font-semibold mb-3">Follow Us</p>
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="w-9 h-9 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="w-9 h-9 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="w-9 h-9 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-purple-700 my-8"></div>

            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Copyright */}
              <div className="flex items-center gap-2 text-purple-200 text-sm">
                <span>© 2025 CareSaathi. All rights reserved.</span>
                <span className="hidden md:inline">|</span>
                <span className="flex items-center gap-1">
                  Made with{" "}
                  <Heart className="w-3 h-3 fill-red-400 text-red-400" /> for
                  India's families
                </span>
              </div>

              {/* Trust Badge */}
              <div className="flex items-center gap-2 text-purple-200 text-sm">
                <span>Trusted by 10K+ families</span>
                <div className="flex gap-0.5">
                  <Heart className="w-3 h-3 fill-red-400 text-red-400" />
                  <Heart className="w-3 h-3 fill-red-400 text-red-400" />
                  <Heart className="w-3 h-3 fill-red-400 text-red-400" />
                  <Heart className="w-3 h-3 fill-red-400 text-red-400" />
                  <Heart className="w-3 h-3 fill-red-400 text-red-400" />
                </div>
              </div>
            </div>

            {/* Developer Credit */}
            <div className="text-center mt-6 pt-6 border-t border-purple-700">
              <p className="text-purple-300 text-xs">
                Designed & Developed by Team CareSaathi
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

const HorizontalCard = ({
  number,
  title,
  subtitle,
  description,
  icon,
  color,
}: any) => {
  const gradients: any = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    pink: "from-pink-500 to-pink-600",
    teal: "from-teal-500 to-teal-600",
  };

  return (
    <div className="text-center">
      <div
        className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${gradients[color]} rounded-full flex items-center justify-center text-white`}
      >
        {icon}
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-xs uppercase text-gray-500">{subtitle}</p>
      <p className="text-sm text-gray-600 mt-2">{description}</p>
    </div>
  );
};

const TestimonialCard = ({
  name,
  avatar,
  message,
  doctor,
  rating,
  category,
  color,
}: any) => {
  const gradients: any = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    teal: "from-teal-500 to-teal-600",
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <Quote className="w-6 h-6 text-gray-300 mb-2" />
      <p className="text-gray-700 text-sm mb-4">"{message}"</p>

      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 bg-gradient-to-br ${gradients[color]} rounded-full flex items-center justify-center text-white`}
        >
          {avatar}
        </div>
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-xs text-gray-500">Consulted {doctor}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 mt-3">
        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        <span className="text-sm">{rating}</span>
        <span className="text-xs ml-2 bg-gray-100 px-2 py-0.5 rounded">
          {category}
        </span>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-12 text-center">
    <p>© 2025 CareSaathi • Doctor Second Opinion</p>
  </footer>
);
