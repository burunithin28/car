"use client";

import Navbar from "@/components/custom/navbar";
import Nav from "@/components/ui/nav";
import Carousel from "@/components/custom/Carousel";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import ReviewForm from "@/components/custom/ReviewForm";

import {
  Calendar,
  ClipboardList,
  CreditCard,
  UserCheck,
  Star,
  Heart,
  Quote,
} from "lucide-react";

export default function Dashboard() {
  const handleBookSession = () => {
    console.log("Book Session clicked!");
  };

  return (
    <div>
      
        <Navbar />
      


      <main className="mt-16">
        {/* Carousel Section */}
        <Carousel
  buttonText="📅 Book Session"
  redirectTo="/signup"
/>


        {/* How It Works Section */}
        <section className="py-16 px-4 bg-gradient-to-b from-white to-blue-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                You're Not Alone
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Taking the first step towards healing takes courage. We're here
                to make the rest of your journey as smooth as possible.
              </p>
            </div>

            {/* Cards Section */}
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HorizontalEmotionalCard
                  number="1"
                  title="Reach Out"
                  subtitle="Your journey begins here"
                  description="Click 'Book Session' whenever you're ready. Create your safe space with us."
                  icon={<Calendar className="w-7 h-7" />}
                  color="blue"
                />

                <HorizontalEmotionalCard
                  number="2"
                  title="Share Comfortably"
                  subtitle="At your own pace"
                  description="Fill in what feels right - your age, name, what's troubling you, and when you'd like to talk."
                  icon={<ClipboardList className="w-7 h-7" />}
                  color="purple"
                />

                <HorizontalEmotionalCard
                  number="3"
                  title="Confirm Your Session"
                  subtitle="Simple and secure"
                  description="A quick, safe payment to hold your spot. We accept all major payment methods."
                  icon={<CreditCard className="w-7 h-7" />}
                  color="pink"
                />

                <HorizontalEmotionalCard
                  number="4"
                  title="Meet Your Guide"
                  subtitle="Matched with care"
                  description="We'll thoughtfully pair you with a mentor who understands. You'll get all details via email and notification."
                  icon={<UserCheck className="w-7 h-7" />}
                  color="teal"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section - Gradient Theme Horizontal */}
        <section className="py-20 px-4 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-10 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur rounded-full mb-4">
                <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                  Trusted by Thousands
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                You're in Good Company
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Join thousands who found the courage to seek support and
                discovered a path to wellness
              </p>
            </div>

            {/* Testimonials Grid - Horizontal Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <GradientTestimonialCard
                name="Priya"
                avatar="P"
                message="I was hesitant at first, but my mentor created such a safe space. I finally feel heard and understood."
                mentor="Dr. Sharma"
                rating={5}
                category="Anxiety"
                color="blue"
              />
              <GradientTestimonialCard
                name="Anonymous"
                avatar="A"
                message="The support I received helped me navigate through the toughest phase of my life. Forever grateful."
                mentor="Counselor Mehta"
                rating={4.8}
                category="Stress Relief"
                color="purple"
              />
              <GradientTestimonialCard
                name="Rahul"
                avatar="R"
                message="Professional, compassionate, and exactly what I needed. Booking a session was the best decision I made."
                mentor="Ms. Kapoor"
                rating={5}
                category="Career Guidance"
                color="teal"
              />
              <GradientTestimonialCard
                name="Anjali"
                avatar="A"
                message="My mentor helped me understand myself better. The sessions are confidential and incredibly supportive."
                mentor="Dr. Verma"
                rating={4.9}
                category="Self Growth"
                color="pink"
              />
              <GradientTestimonialCard
                name="Anonymous"
                avatar="?"
                message="I found clarity and peace through these sessions. The mentors truly care about your wellbeing."
                mentor="Counselor Reddy"
                rating={5}
                category="Anxiety"
                color="indigo"
              />
              <GradientTestimonialCard
                name="Vikram"
                avatar="V"
                message="A life-changing experience. I learned coping strategies that actually work. Highly recommend."
                mentor="Ms. Joshi"
                rating={4.7}
                category="Stress Relief"
                color="emerald"
              />
            </div>

            {/* Stats & CTA */}
            <div className="bg-white/70 backdrop-blur rounded-3xl p-8 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    2,847+
                  </div>
                  <div className="text-sm text-gray-600">
                    Sessions Completed
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    4.9/5
                  </div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                    98%
                  </div>
                  <div className="text-sm text-gray-600">Would Recommend</div>
                </div>
              </div>
              <button
                onClick={handleBookSession}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all text-sm font-medium"
              >
                Book Your Session Now
              </button>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-gradient-to-b from-pink-50 to-white">
          <div className="max-w-7xl mx-auto">
            <ReviewForm
              onSubmit={(review) => {
                console.log("New review:", review);
                // Handle review submission (e.g., send to API)
              }}
            />
          </div>
        </section>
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

// How It Works Card Component
const HorizontalEmotionalCard = ({
  number,
  title,
  subtitle,
  description,
  icon,
  color,
}: {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  color: "blue" | "purple" | "pink" | "teal";
}) => {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600 border-blue-200",
    purple: "from-purple-500 to-purple-600 border-purple-200",
    pink: "from-pink-500 to-pink-600 border-pink-200",
    teal: "from-teal-500 to-teal-600 border-teal-200",
  };

  return (
    <div className="relative flex flex-col items-center text-center group">
      {/* Icon Circle */}
      <div className="relative z-10 mb-4">
        <div
          className={`w-16 h-16 bg-gradient-to-br ${
            colorClasses[color].split(" ")[0]
          } rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          {icon}
        </div>
        <div
          className={`absolute -bottom-1 -right-1 w-7 h-7 bg-white border-2 ${
            colorClasses[color].split(" ")[1]
          } rounded-full flex items-center justify-center text-xs font-bold text-gray-700`}
        >
          {number}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          {subtitle}
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

// Gradient Testimonial Card Component
const GradientTestimonialCard = ({
  name,
  avatar,
  message,
  mentor,
  rating,
  category,
  color,
}: {
  name: string;
  avatar: string;
  message: string;
  mentor: string;
  rating: number;
  category: string;
  color: "blue" | "purple" | "pink" | "teal" | "indigo" | "emerald";
}) => {
  const gradients = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    pink: "from-pink-500 to-pink-600",
    teal: "from-teal-500 to-teal-600",
    indigo: "from-indigo-500 to-indigo-600",
    emerald: "from-emerald-500 to-emerald-600",
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
      <Quote className="w-8 h-8 text-gray-200 mb-3" />
      <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-1">
        "{message}"
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div
          className={`w-12 h-12 bg-gradient-to-br ${gradients[color]} rounded-full flex items-center justify-center text-white font-semibold shadow-md`}
        >
          {avatar}
        </div>
        <div className="flex-1">
          <div className="font-semibold text-gray-900">{name}</div>
          <div className="text-xs text-gray-600">Session with {mentor}</div>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-900">
              {rating}
            </span>
          </div>
          <span
            className={`text-xs px-2 py-0.5 bg-gradient-to-r ${gradients[color]} text-white rounded-full mt-1`}
          >
            {category}
          </span>
        </div>
      </div>
    </div>
  );
};
