"use client";
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Star,
  Paperclip,
} from "lucide-react";
import { ArrowRight, ArrowLeft, Mail, Phone } from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import ContactForm from "../../contactForm/ContactForm";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { submitContactForm } from "@/services/send-call-request";
import {
  partners,
  bottomFeatures,
  portfolioSlides,
  technologies,
  stats,
  industries,
  faqsData,
  testimonials,
} from "../../../../utils/data";
import {
  slides,
  ServiceSectionData,
  appData,
  tabs,
  services
} from "./data";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Images data.ts se aati hain, text yahan hai
const imageAt = (list, i, key) => list[i % list.length]?.[key];

const solutions = [
  {
    title: "General Dating App Development",
    description:
      "Our general dating apps accommodate multiple preferences without making things complicated. Our developers build applications where users can create detailed profiles, set age ranges and locations, and express interest through advanced search filters and swipe-based discovery options.",
  },
  {
    title: "LGBTQ+ Dating App Development",
    description:
      "We offer features such as flexible identity and profile fields, location-based connections, community moderation tools, and relationship preferences, so members can explore better-suited profiles rather than relying on conventional categories.",
  },
  {
    title: "Interest-Based Dating App Development",
    description:
      "Interest-based dating app development gives you interest-led interaction and interest-based profiles. Members can browse by specific requirements, interests, and compatibility, build relationships, and share their favorite activities. These capabilities allow you to build a dating product around a recognizable niche instead of competing solely through conventional profile browsing.",
  },
  {
    title: "Religion-Based Dating App Development",
    description:
      "We create religion-based dating apps that help people find partners according to their religious affiliation, cultural traditions, relationship expectations, and personal beliefs. You get faith-oriented registration, value-based matching, private communication, and relationship intention settings, which help members indicate whether they are looking for marriage, a serious relationship, or something more casual.",
  },
  {
    title: "Senior Dating App Development",
    description:
      "We build senior dating applications with easy-to-use features. Clear navigation, organized functionality, age-appropriate discovery, account safety management, and simplified profile creation make the app comfortable for older adults. It is a great way to support them in overcoming loneliness and finding companionship.",
  },
];

const featureSlides = [
  {
    title: "Gamification Elements",
    description:
      "Make the dating experience more engaging and interactive with gaming features that encourage users to participate, explore, and connect. Our developers integrate fun activities and reward-based interactions that give users more reasons to return to your app.",
    points: [
      "Profile Milestones",
      "Interactive Match Quests",
      "Spin-to-Win Rewards",
      "Achievement Levels",
      "Engagement Rewards",
    ],
  },
  {
    title: "Voice/Video Profile Intros",
    description:
      "Let users make their profiles more expressive with short voice recordings and video introductions. Instead of relying entirely on photos and written descriptions, members can hear and see potential matches before deciding to connect.",
    points: [
      "Voice-Based Introductions",
      "Video Profile Clips",
      "Profile Playback Privacy Preferences",
      "More Informed Matching",
    ],
  },
  {
    title: "Photo/Video Verification",
    description:
      "Add an extra layer of identity checks to your dating platform with photo and video verification. Combining AI-assisted screening with manual review, this feature helps identify suspicious accounts, detect impersonation, and make profile authenticity easier to establish.",
    points: [
      "Live Selfie Verification",
      "AI Image Screening",
      "Manual Verification Review",
      "Verified Profile Badges",
      "Suspicious Account Detection",
    ],
  },
  {
    title: "Incognito Mode",
    description:
      "Give users greater control over their dating experience with an incognito browsing option. This feature lets members explore profiles privately, manage who can discover them, and decide when they want to make their profiles visible to others.",
    points: [
      "Private Profile Browsing",
      "Visibility Preferences",
      "Selective Profile Exposure",
      "Discreet Match Discovery",
      "On-Demand Privacy",
    ],
  },
].map((item, i) => ({ ...item, id: i + 1, image: imageAt(slides, i, "image") }));

const serviceSections = [
  {
    title: "AI, AR & Immersive Dating App Development",
    description:
      "Our immersive dating apps give you AI-powered dating features and an engaging digital browsing experience. From augmented reality features to machine learning algorithms, members find more ways to interact beyond the traditional profile. Each feature can be chosen around your app idea and audience.",
    features: [
      "Smart match ranking and scoring",
      "AI-integrated dating support",
      "Machine learning-based recommendations",
      "3D experiences and virtual dating",
    ],
  },
  {
    title: "Secure & Scalable Dating App Development",
    description:
      "A dating platform needs protection against risks that are specific to online dating: fake profiles, catfishing, romance scams, unsolicited messages, photo misuse, and unwanted location tracking. DevApp Grid develops security features around these challenges, helping you create a dating environment where users can interact with greater confidence while your platform is prepared for growing activity.",
    features: [
      "Fake Profile Detection & User Verification",
      "Dating Profile Privacy Controls",
      "Safe In-App Messaging",
      "Catfishing, Harassment & Scam Prevention",
      "Secure Matchmaking & User Data",
      "Scalable Dating App Backend",
      "Privacy Management & Compliance Support",
    ],
  },
].map((item, i) => ({
  ...item,
  imageUrl: imageAt(ServiceSectionData, i, "imageUrl"),
  imageAlt: item.title,
}));

// Image, heading aur tech icons usi project ke portfolioSlides se aate hain (title match hone par)
const projects = [
  {
    match: /manufactur/i,
    title: "Manufacturing App Development Services",
    description:
      "DevApp Grid’s manufacturing app development service helps manufacturers digitize production and properly manage factory operations with connected software solutions. Here are the features you can get from us:",
    features: [
      "Manufacturing Execution System",
      "Production Planning & Scheduling Software",
      "Inventory & Raw Material Management",
      "Quality Management Software",
      "Equipment & Maintenance Management",
    ],
  },
  {
    match: /fantasy/i,
    title: "Fantasy App Development Services",
    description:
      "Behind every successful fantasy app, there is more than development. It takes a smooth system that handles players, live match data, point calculations, and user transactions reliably. Our fantasy platform brings fans closer to the sport, adds to their enjoyment of cricket, and fuels competition between players. What we can build into your fantasy app:",
    features: [
      "User Registration & Player Profiles",
      "Fantasy Team Creation",
      "Live Match Data Integration",
      "Fantasy Points Calculation",
      "Contests & Leagues",
      "Live Leaderboards",
    ],
  },
  {
    match: /immigration/i,
    title: "Immigration Management Software Development",
    description:
      "Our immigration software development service covers the full immigration spectrum. Whether you are a law firm, recruitment agency, or immigration consultant that needs to collect application forms and track visa status, we’ve got it all covered. Our solution is built around your agency’s workflow and includes:",
    features: [
      "Immigration Case Management",
      "Client & Applicant Management",
      "Document Management",
      "Visa Application Tracking",
      "Appointment & Deadline Management",
      "Automated Notifications & Reminders",
    ],
  },
].map(({ match, ...item }) => {
  const existing = portfolioSlides.find((s) => match.test(s.title));
  return {
    ...item,
    heading: existing?.heading,
    image: existing?.image,
    technologies: existing?.technologies ?? [],
  };
});

const whyCards = [
  {
    title: "Dating Experiences Designed Around User Behavior",
    description:
      "We sketch the entire dating journey, from account registration and profile creation to finding potential partners, sending likes, matching, and starting conversations. Features such as profile prompts, interest tags, preference filters, and compatibility indicators help users find relevant profiles without complication.",
  },
  {
    title: "Smarter Matchmaking Beyond Basic Swiping",
    description:
      "A successful dating platform needs more than a swipe-left or swipe-right interface. We develop matchmaking systems that consider user preferences, age ranges, location, shared interests, relationship goals, and profile activity. AI-assisted recommendations and compatibility scoring can further refine profile suggestions as the platform gathers relevant user interaction data.",
  },
  {
    title: "Dating App UX That Keeps Conversations Moving",
    description:
      "We design intuitive interfaces that make profile browsing, matching, and messaging feel effortless. From swipe gestures and match notifications to in-app chat, typing indicators, read receipts, and conversation prompts, every interaction is designed to reduce friction and help users move naturally from discovering someone to starting a conversation.",
  },
  {
    title: "User Verification, Privacy, and Dating Safety",
    description:
      "Trust is a major factor in whether users continue using a dating app. We can integrate selfie verification, phone and email authentication, profile reporting, user blocking, photo moderation, and suspicious activity detection. Privacy controls also allow users to manage profile visibility, location-sharing preferences, and personal information, helping create a more controlled dating environment.",
  },
  {
    title: "Monetization That Fits Your Dating Business Model",
    description:
      "Your revenue model should support the dating experience rather than interrupt it. We develop flexible monetization systems, including freemium access, premium subscriptions, in-app purchases, and pay-per-feature options. Premium capabilities can include unlimited likes, profile boosts, advanced discovery filters, rewind options, and visibility upgrades, depending on your product strategy.",
  },
  {
    title: "Dating Platforms for Specific Audiences and Communities",
    description:
      "Not every dating app should compete for the same audience. We develop niche dating platforms for specific communities and relationship preferences, including faith-based dating, LGBTQ+ dating, senior dating, professional matchmaking, and interest-based communities. Features, profile fields, discovery filters, and community guidelines can be tailored to the expectations of each audience.",
  },
  {
    title: "Scalable Architecture for Growing Dating Communities",
    description:
      "A growing dating platform brings increasing demands on profile discovery, messaging, media storage, notifications, and real-time interactions. We build scalable back-end systems, API integrations, cloud infrastructure, and database architecture that can support expanding user bases and increasing activity without requiring a complete rebuild as your platform evolves.",
  },
  {
    title: "Analytics That Reveal What Users Actually Want",
    description:
      "Downloads alone do not tell you whether a dating app is working. We can integrate analytics to track registration completion, profile creation, daily active users, match rates, message response rates, subscription conversions, and user retention. These insights help identify where users drop off, which features generate engagement, and where product improvements can make the biggest difference.",
  },
  {
    title: "Development Support From MVP to Market Expansion",
    description:
      "Whether you're entering the dating industry with an MVP or expanding an existing platform, we support the complete development lifecycle. Our services cover product discovery, feature planning, UI/UX design, native or cross-platform app development, matchmaking integration, quality assurance, app store deployment, and ongoing maintenance. As your user base grows, we can help introduce new features, improve existing functionality, and adapt the platform to changing market demands.",
  },
].map((item, i) => ({ ...item, image: imageAt(services, i, "image") }));

// Phone: sirf digits, +, space, -, ( ) — "+" sirf shuru mein
const sanitizePhone = (value) =>
  value.replace(/[^\d+\s()-]/g, "").replace(/(?!^)\+/g, "").slice(0, 20);

// 10–15 digits zaroori
const getPhoneError = (phone) => {
  const value = (phone || "").trim();
  if (!value) return "Phone number is required";
  const cleaned = value.replace(/[\s()-]/g, "");
  if (!/^\+?\d+$/.test(cleaned)) return "Phone number can only contain digits";
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length < 10) return "Phone number must be at least 10 digits";
  if (digits.length > 15) return "Phone number cannot be more than 15 digits";
  if (/^(\d)\1+$/.test(digits)) return "Enter a valid phone number";
  return "";
};

// FAQPage schema — wahi sawal jo page par dikh rahe hain (points bhi jawab mein)
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqsData.map((f) => ({
    "@type": "Question",
    name: String(f.question),
    acceptedAnswer: {
      "@type": "Answer",
      text: [String(f.answer || ""), ...(f.points || [])].join(" ").replace(/<[^>]*>/g, "").trim(),
    },
  })),
};

// Component ka naam theek kiya (ye Dating page hai, SocialMedia nahi)
export default function DatingApp() {
  const [activeTab, setActiveTab] = useState("trainer");
  const [activetechnologies, setActivetechnologies] = useState(0);
  const [open, setOpen] = useState(-1);
    const [errors, setErrors] = useState({});
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // ADD THIS LINE: formData state yahan add karein
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "",
    service_category: "",
    file: null,
    sendNda: false,
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });
  const router = useRouter();
  const processSteps = [
    {
      stepLabel: "STEP 1",
      tabTitle: "1. Discover",
      heading: "Discover",
      description:
        "We conduct full-scale research and gather insights on market trends, customer satisfaction points, and competitors first to plan a success-worthy app design.",
    },
    {
      stepLabel: "STEP 2",
      tabTitle: "2. Design",
      heading: "Design",
      description:
        "Our designers develop an interactive and iterative app infrastructure, with a simple UI/UX, user-friendly navigations, and more.",
    },
    {
      stepLabel: "STEP 3",
      tabTitle: "3. Build",
      heading: "Build",
      description:
        "Next, trained developers at our Top On-Demand App Development company use the planned technology stack and coding skills to complete the app-building process, adding features and configurations.",
    },
    {
      stepLabel: "STEP 4",
      tabTitle: "4. Deliver",
      heading: "Deliver",
      description:
        "After multiple testing batches, the app is finally ready to deploy, across iOS or Android platforms, or both- we focus on after-launch support as well.",
    },
  ];

  // Form State
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, file: e.target.files[0] }));
    }
  };
    const validateForm = () => {
    const newErrors = {};

    if (!formData.name || !formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email || !formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    const phoneError = getPhoneError(formData.phone);
    if (phoneError) {
      newErrors.phone = phoneError;
    }

    return newErrors;
  };
  const handleChange = (e) => {
    const { name } = e.target;
    const value = name === "phone" ? sanitizePhone(e.target.value) : e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);
    setStatusMessage({
      type: "",
      text: "",
    });

    try {
      const payload = new FormData();

      payload.append("name", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append("phone", formData.phone.replace(/[\s()-]/g, ""));
      payload.append("message", formData.message.trim());
      payload.append("is_nda", formData.sendNda ? "1" : "0");
      payload.append("service", formData.service || "");
      payload.append("service_category", formData.service_category || "");

      if (formData.file instanceof File) {
        payload.append("file", formData.file);
      }

      await submitContactForm(payload);
      router.push("/thanks-You");
      setStatusMessage({
        type: "success",
        text: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        service: "",
        service_category: "",
        file: null,
        sendNda: false,
      });

      setErrors({});

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Form submit failed:", error?.response?.data || error);

      let errorMessage = "Failed to send message. Please try again later.";

      if (error?.response?.data?.errors?.file) {
        errorMessage = error.response.data.errors.file.join(" ");
      } else if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error?.message) {
        errorMessage = error.message;
      }

      setStatusMessage({
        type: "error",
        text: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <div className="w-full max-w-7xl mx-auto">
        <section className="w-full max-w-7xl mx-auto px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-snug bg-linear-to-r from-red-500 via-red-800 to-red-900 bg-clip-text text-transparent">
                Custom Dating App
                <br className="hidden sm:block" />
                Development Company
              </h1>

              <p className="text-base md:text-lg leading-relaxed text-black">
                Create a dating app that helps users onboard quickly, start conversations
                without wasting time, and find authentic profiles. At DevApp Grid, launching a
                dating app takes you beyond profiles on a screen. We help companies and
                individuals turn a dating app into a convenient way to meet people outside
                their usual circles and create unforgettable memories.
              </p>

              <p className="text-base md:text-lg leading-relaxed text-black">
                If you are planning to start a matchmaking business or a people-centered
                dating platform, we handle the backend and technical work needed to bring your
                product to the digital market and make it stand out. From product preparation
                to couple matching and an artistic, loving interface, we design and develop
                around your business model’s needs.
              </p>
              <ul className="mt-8 space-y-5 text-lg">
                <li className="flex items-center gap-1 mb-2">
                  <ChevronRight size={14} />
                  Custom UI/UX as per desired user flow
                </li>
                <li className="flex items-center gap-1 mb-2">
                  <ChevronRight size={14} />
                  Secure user authentication & privacy features
                </li>
                <li className="flex items-center gap-1 mb-2">
                  <ChevronRight size={14} />
                  Real-time chat, match, and notification modules
                </li>
                <li className="flex items-center gap-1 mb-2">
                  <ChevronRight size={14} />
                  Scalable backend for user growth and analytics
                </li>
              </ul>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-6">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-700 text-white font-semibold px-6 py-3 transition duration-200 shadow-md"
                >
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 bg-white text-black border border-gray-300 hover:border-gray-400 font-semibold px-6 py-3 transition duration-200 shadow-sm"
                >
                  See Our Work <ArrowRight className="w-4 h-4 text-black" />
                </Link>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-5 relative pt-6 pr-4">
              <div className="relative bg-[#F7F8FA] border border-blue-100/60  p-6 md:p-8 w-full shadow-lg">
                {/* Top Right Ribbon Badge */}
                <div className="absolute -top-6 -right-3 z-10 w-24 md:w-28 drop-shadow-md">
                  <img
                    src="/images/contact-form-logo.png"
                    alt="Same Day Response Guaranteed"
                    className="w-full h-auto object-contain"
                  />
                </div>

                {/* Form Heading */}
                <h2 className="text-xl md:text-2xl font-extrabold text-black mb-1">
                  Request a Free Quote
                </h2>
                <p className="text-xs md:text-sm text-black font-medium mb-8">
                  Guaranteed Response within One Business Day!
                </p>
                
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 sm:space-y-6"
                  noValidate
                >
                  <div>
                    <label htmlFor="dating-name" className="sr-only">Name</label>
                    <input
                      id="dating-name"
                      autoComplete="name"
                      type="text"
                      name="name"
                      placeholder="Name*"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full bg-transparent border-b-2 ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      } focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                    />
                    {errors.name && (
                      <span className="text-xs text-red-600 mt-1 block">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="dating-email" className="sr-only">Email</label>
                    <input
                      id="dating-email"
                      autoComplete="email"
                      type="email"
                      name="email"
                      placeholder="Email*"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={loading}
                      className={`w-full bg-transparent border-b-2 ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      } focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-600 mt-1 block">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="dating-phone" className="sr-only">Phone</label>
                    <input
                      id="dating-phone"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={20}
                      aria-invalid={!!errors.phone}
                      type="tel"
                      name="phone"
                      placeholder="Phone*"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() =>
                        formData.phone &&
                        setErrors((prev) => ({ ...prev, phone: getPhoneError(formData.phone) }))
                      }
                      disabled={loading}
                      className={`w-full bg-transparent border-b-2 ${
                        errors.phone ? "border-red-500" : "border-gray-300"
                      } focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                    />
                    {errors.phone && (
                      <span className="text-xs text-red-600 mt-1 block">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="dating-message" className="sr-only">Project details</label>
                    <textarea
                      id="dating-message"
                      name="message"
                      rows={3}
                      placeholder="Write a brief about your project..."
                      value={formData.message}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full bg-transparent border-b-2 border-gray-300 focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 resize-y transition-colors disabled:opacity-50"
                    />
                  </div>

                  {/* File Upload & NDA Checkbox */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs md:text-sm text-black pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer font-medium hover:text-black shrink-0">
                      <Paperclip className="w-4 h-4 text-black" />
                      <span>Upload file:</span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        disabled={loading}
                        className="hidden"
                      />
                    </label>

                    <span className="text-black truncate max-w-full sm:max-w-45">
                      {formData.file ? formData.file.name : "No file chosen."}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="nda"
                      checked={formData.sendNda}
                      disabled={loading}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          sendNda: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 border-gray-400 text-red-600 focus:ring-red-600 cursor-pointer rounded-xs"
                    />
                    <label
                      htmlFor="nda"
                      className="text-xs md:text-sm font-semibold  cursor-pointer"
                    >
                      Please Send NDA
                    </label>
                  </div>
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-red-700 hover:bg-red-600 disabled:bg-red-400 font-bold text-xs md:text-sm py-3 px-6 transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed rounded-sm text-white!"
                    >
                      {loading ? (
                        <span className="text-white font-bold">Sending...</span>
                      ) : (
                        <span className="text-white font-bold flex items-center gap-2">
                          Schedule a free consultation
                          <ArrowRight className="w-4 h-4 shrink-0 text-white" />
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section className="py-12 px-4 max-w-6xl mx-auto font-sans text-center text-black">
          <h2 className="text-2xl md:text-4xl font-extrabold text-black mb-6">
            Why Choose DevApp Grid for Custom Dating App Development in the USA?
          </h2>

          <div className="space-y-6 text-sm md:text-base leading-relaxed  max-w-6xl mx-auto mb-10">
            <p>
              Picking a dating app development company in Los Angeles is one of the first
              major decisions you will make. You have to launch your own dating app in a
              competitive market where many dating apps already exist. Because of that, you
              need more than just a team.
            </p>

            <p>
              At DevApp Grid, our skilled developers approach custom dating app development
              by starting with the decisions behind your application. We work with you to
              define how people will join, what verification they will need, and what
              information they’ll use to find compatible people. This gives development a
              clear direction before individual screens and functions start taking shape.
              Let’s build your dating app the right way with the best dating app development
              company.
            </p>
          </div>
          <div className="w-full overflow-hidden ">
            <Image
              src="/images/Custom-Dating-App-Development-USA.png"
              alt="Custom dating app development in the USA"
              width={1200}
              height={800}
              sizes="100vw"
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        <section className="py-12 px-4 max-w-7xl mx-auto font-sans">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="flex flex-col gap-y-6">
              <h2 className="text-2xl lg:text-3xl font-extrabold text-black leading-snug">
                Dating App Development Solutions for Different Audiences and Business Models
              </h2>
              <p className="text-sm md:text-base  leading-relaxed">
                A dating app should be designed properly, from a quick introduction to serving
                each community’s specific expectations around relationships, lifestyles, and
                shared interests. We design custom dating applications around the needs of
                each platform. Not every platform works on the same idea of compatibility, so
                here are the types of dating applications we offer.
              </p>
              <div className="flex flex-col gap-y-5">
                {solutions.map((item, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <span className="text-black font-bold text-lg leading-snug shrink-0">
                      &#8250;
                    </span>
                    <p className="text-sm md:text-base  leading-relaxed">
                      <strong className="font-bold text-black">
                        {item.title}:
                      </strong>{" "}
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/lets-talk"
                  className="inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-6 py-3 transition duration-200 shadow-sm"
                >
                  Start a Conversation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="w-full h-full flex justify-center lg:justify-end">
              <Image
                src="/images/On-Demand-Dating-App-Solutions.png"
                alt="On-Demand Dating App Development"
                width={1024}
                height={768}
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="w-full max-w-lg lg:max-w-none h-auto object-cover rounded-xs"
              />
            </div>
          </div>
        </section>
        <section className="mt-10">
          <style>{`
              .portfolio-slider .swiper-pagination-bullet {
                background-color: #cbd5e1 !important;
                opacity: 1 !important;
              }
              .portfolio-slider .swiper-pagination-bullet-active {
                background-color: #dc2626 !important; /* Red Color */
              }
            `}</style>
          <div className="mx-auto max-w-7xl">
            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              className="portfolio-slider"
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
            >
              {featureSlides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 mb-10 px-5">
                    <div className="w-full lg:w-1/2">
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        width={1200}
                        height={800}
                        sizes="100vw"
                        className="w-full h-64 sm:h-80 md:h-96 lg:h-155 object-cover"
                      />
                    </div>
                    <div className="w-full lg:w-1/2">
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 lg:mb-6">
                        {slide.title}
                      </h2>

                      <p className="text-black leading-7 lg:leading-8 mb-6 lg:mb-8">
                        {slide.description}
                      </p>

                      <div className="space-y-3 lg:space-y-4">
                        {slide.points.map((point, index) => (
                          <div
                            key={index}
                            className="flex gap-3 items-baseline"
                          >
                            <ChevronRight size={17} />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
        <section className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16 space-y-16 md:space-y-24">
          {serviceSections.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col lg:flex-row gap-8 lg:gap-12 ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
              >
                <div className="w-full lg:w-1/2 space-y-6">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black leading-tight">
                    {item.title}
                  </h2>

                  <p
                    className="text-black text-sm md:text-base leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />
                  <ul className="space-y-4 pt-2">
                    {item.features.map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-center gap-3 text-black font-semibold text-sm md:text-base"
                      >
                        <ChevronRight className="w-4 h-4 text-black shrink-0 stroke-[2.5]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full lg:w-1/2 min-h-87.5 sm:min-h-112.5 relative overflow-hidden shadow-sm">
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt || item.title}
                    width={1200}
                    height={800}
                    sizes="100vw"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            );
          })}
        </section>

        <section >
          <div className="max-w-7xl mx-auto px-4">
            <div className=" bg-red-50 px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <Image
                src="/images/letdiscuss-icon.webp"
                alt="Talk to the DevApp Grid team"
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Ready to Get Started?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                Call us Today for a Free Consultation:
              </p>

              {/* Contact Box */}
              <div className="flex justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <div className="flex items-center justify-center gap-2 text-center lg:text-left break-all">
                    <div
                      className="w-6 h-6 bg-red-600"
                      style={{
                        maskImage: "url(/icons/email-icon.svg)",
                        maskRepeat: "no-repeat",
                        maskSize: "contain",
                        WebkitMaskImage: "url(/icons/email-icon.svg)",
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                      }}
                    ></div>
                    <a href="mailto:info@DevAppgrid.com" className="font-medium text-sm sm:text-base hover:text-red-700">
                      info@DevAppgrid.com
                    </a>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-center lg:text-left">
                    <div
                      className="w-6 h-6 bg-red-600"
                      style={{
                        maskImage: "url(/icons/phone-icon.svg)",
                        maskRepeat: "no-repeat",
                        maskSize: "contain",
                        WebkitMaskImage: "url(/icons/phone-icon.svg)",
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                      }}
                    ></div>
                    <span className="font-medium text-sm sm:text-base leading-6">USA:</span>
                    <a href="tel:+18669788570" className="font-medium text-sm sm:text-base leading-6 hover:text-red-700">
                      +1 (866) 978-8570,
                    </a>
                    <a href="tel:+13237477192" className="font-medium text-sm sm:text-base leading-6 hover:text-red-700">
                      +1 (323) 747-7192
                    </a>
                  </div>
                </div>
              </div>

              <Link
                href="/lets-talk"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3  transition cursor-pointer"
              >
                Let’s Discuss
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
        <section className="w-full max-w-5xl mx-auto md:py-16 px-5 mt-10">
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-4xl font-bold text-black">
              Essential Features for a Modern Dating App
            </h2>
            <p className="text-black text-sm md:text-base max-w-6xl mx-auto">
              Great dating apps make it easy to discover people, express interest, start conversations,
              and build meaningful connections. We combine the essential functionality users expect with carefully selected features that
              support engagement, trust, personalization, and long-term platform growth.
            </p>
          </div>
        </section>
        <div className="max-w-6xl mx-auto p-6 font-sans">
          <div className="flex justify-center mb-8 w-full">
            <div className="flex gap-8 border-b border-red-200">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative pb-3 text-base md:text-lg transition-colors duration-200 ${isActive
                      ? "text-red-600 font-semibold"
                      : "text-black hover:text-red-700 font-normal cursor-pointer"
                      }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Har tab ka content HTML mein (Google parh sake), sirf active nazar aata hai */}
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={activeTab === tab.id ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" : "hidden"}
            >
              {(appData[tab.id] || []).map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 p-6 flex flex-col items-center justify-center text-center rounded-sm min-h-36 gap-3"
                >
                  <Image
                    src={item.iconPath}
                    alt={item.title}
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain"
                  />
                  <span className="text-black font-medium text-sm md:text-base">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <section >
          <div className="max-w-7xl mx-auto px-4">
            <div className="mt-10 bg-red-50  px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <Image
                src="/images/letdiscuss-icon.webp"
                alt="Talk to the DevApp Grid team"
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Want to Talk About Your Dating App Project?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                Send your requirements to:
              </p>
              <div className="flex justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <div className="flex items-center justify-center gap-2 text-center lg:text-left break-all">
                    <div
                      className="w-6 h-6 bg-red-600"
                      style={{
                        maskImage: "url(/icons/email-icon.svg)",
                        maskRepeat: "no-repeat",
                        maskSize: "contain",
                        WebkitMaskImage: "url(/icons/email-icon.svg)",
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                      }}
                    ></div>
                    <a href="mailto:info@DevAppgrid.com" className="font-medium text-sm sm:text-base hover:text-red-700">
                      info@DevAppgrid.com
                    </a>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-center lg:text-left">
                    <div
                      className="w-6 h-6 bg-red-600"
                      style={{
                        maskImage: "url(/icons/phone-icon.svg)",
                        maskRepeat: "no-repeat",
                        maskSize: "contain",
                        WebkitMaskImage: "url(/icons/phone-icon.svg)",
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                      }}
                    ></div>
                    <span className="font-medium text-sm sm:text-base leading-6">USA:</span>
                    <a href="tel:+18669788570" className="font-medium text-sm sm:text-base leading-6 hover:text-red-700">
                      +1 (866) 978-8570,
                    </a>
                    <a href="tel:+13237477192" className="font-medium text-sm sm:text-base leading-6 hover:text-red-700">
                      +1 (323) 747-7192
                    </a>
                  </div>
                </div>
              </div>

              <Link
                href="/lets-talk"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3  transition cursor-pointer"
              >
                Let’s Talk
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
        <section className="py-12 px-4 max-w-6xl mx-auto font-sans text-black space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="w-full h-full overflow-hidden rounded-sm">
              <Image
                src="/images/our-developers.jpg"
                alt="Hire dating app developers"
                width={1200}
                height={800}
                sizes="100vw"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-left">
              <h2 className="text-2xl md:text-3xl font-extrabold text-black">
                Hire Top Dating App Developers in the USA
              </h2>

              <p className="text-sm md:text-base  leading-relaxed">
                DevApp Grid offers some of the top dating app development solutions in Los
                Angeles, delivered by professional developers. Dating is not a monolithic
                category, so we go beyond a swipe left/right interface to win members. With
                our dating apps, you get the entire spectrum of relationship and social logic,
                retention dynamics, monetization mechanics, and unique product and couple
                logic.
              </p>

              <p className="text-sm md:text-base  leading-relaxed">
                Our developers follow a structured delivery methodology shaped by many years
                of delivering apps in a competitive consumer market. We turn every concept
                into a smooth operational feature, such as proximity-based matching, profile
                prompts, subscription-based membership, and profile boosts.
              </p>

              <p className="text-sm md:text-base  leading-relaxed">
                If you want swipe-based matchmaking, proximity-based matching, niche dating,
                real-time chat, and advanced discovery filters in your app, just reach out to
                us. We have professionals who can do this without delaying your deadline.
              </p>
            </div>
          </div>

          <div className="text-center max-w-6xl mx-auto space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-black">
              What Goes Into the Cost of Hiring a Dating App Development Company Like DevApp
              Grid?
            </h2>

            <div className="space-y-4 text-sm md:text-base  leading-relaxed">
              <p>
                Your investment depends on how your product will operate, how it will attract
                members, and how it will generate revenue. We build many categories of dating
                applications, and the cost depends on their specifications. A swipe-based
                matchmaking app and an exclusive members-only dating app are priced
                differently.
              </p>

              <p>
                Your monetization strategy also affects the cost. The most important
                consideration is how much of the experience you want to customize and own.
                Identity checks, location-oriented discovery, and third-party video calling
                services can each require different integrations and development work.
              </p>

              <p>
                If you plan to launch a dating app, fill out our form and tell us what kind of
                app you require. We’ll help you identify the launch essentials, plan what
                comes next, and give you a budget-friendly quote according to your needs.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/lets-talk"
                className="inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-7 py-3 transition duration-200 shadow-md"
              >
                Get a Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="space-y-8 text-center">
            <div className="w-full overflow-hidden ">
              <Image
                src="/images/healthcare-app-built.jpg"
                alt="Dating app development cost"
                width={1200}
                height={800}
                sizes="100vw"
                className="w-full h-auto object-cover max-h-96"
              />
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-black mb-3">
                Endeavors That Make Us Proud
              </h2>
              <p className="text-sm md:text-base  max-w-6xl mx-auto leading-relaxed">
                DevApp Grid has already carved out its own space in the market. Now it’s your
                turn to take your business to the next level with the best dating app
                development company in Los Angeles. Take a look at other best-selling projects
                that we are proud of.
              </p>
            </div>
          </div>
        </section>

        <section>
          <style>{`
                        .portfolio-slider .swiper-pagination-bullet {
                          background-color: #cbd5e1 !important;
                          opacity: 1 !important;
                        }
                        .portfolio-slider .swiper-pagination-bullet-active {
                          background-color: #dc2626 !important; /* Red Color */
                        }
                      `}</style>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            className="portfolio-slider"
            loop={true}
          >
            {projects.map((slide, index) => (
              <SwiperSlide key={index} className="h-auto!">
                <div className="bg-red-50 px-4 sm:px-6 md:px-12 py-8 sm:py-10 h-full flex flex-col justify-between">
                  <div>
                    {slide.heading && (
                      <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-center mb-6 sm:mb-10">
                        {slide.heading}
                      </h2>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
                      <div>
                        <h3 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4 sm:mb-6">
                          {slide.title}
                        </h3>

                        <p className=" leading-7 sm:leading-8 mb-6 sm:mb-8 text-sm sm:text-base">
                          {slide.description}
                        </p>

                        <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-sm sm:text-base">
                          {slide.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <ChevronRight className="w-4 h-4  shrink-0 stroke-[2.5]" />{" "}
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-6 sm:gap-8 mb-6 sm:mb-8">
                          {slide.technologies.map((tech, i) => (
                            <div key={i} className="text-center">
                              <Image
                                src={tech.icon}
                                alt={tech.name}
                                width={32}
                                height={32}
                                className="w-7 h-7 sm:w-8 sm:h-8 mx-auto"
                              />
                              <p className="text-xs sm:text-sm mt-2">
                                {tech.name}
                              </p>
                            </div>
                          ))}
                        </div>

                        <button className="group w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-semibold flex justify-center items-center gap-3 transition cursor-pointer">
                          View Case Study
                          <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>
                      </div>

                      <div className="flex justify-center">
                        {slide.image && (
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            width={1200}
                            height={800}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
        <section className="w-full max-w-7xl mx-auto py-12 space-y-16">
          <div className="bg-red-50 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black leading-tight">
                More Than Profiles and Swipes. See Our Dating App Projects.
              </h2>
              <p className="text-black text-sm md:text-base leading-relaxed">
                Every dating platform has its own way of helping people meet. Get a closer
                look at our portfolio to see the different matchmaking experiences, discovery
                features, and communication tools we’ve developed.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm py-3.5 px-6 transition-colors shrink-0"
            >
              <span>See Our Work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <div className="text-center max-w-4xl mx-auto space-y-4 mt-4 px-5">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black">
            The Tech Stack Behind Modern Dating Platforms
          </h2>
          <p className="text-black text-sm md:text-base leading-relaxed">
            You don’t have to worry about the technology. We choose the development
            frameworks, APIs, cloud-based services, and modern databases that keep your
            dating platform running smoothly.
          </p>
        </div>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 ">
            <div className="flex justify-center mb-10 ">
              <div className="flex flex-wrap gap-8 border-b border-red-300">
                {technologies.map((tab, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-pressed={activetechnologies === index}
                    onClick={() => setActivetechnologies(index)}
                    className={`relative py-4 text-lg transition-all duration-200 cursor-pointer ${activetechnologies === index
                      ? "text-red-600 font-semibold"
                      : "text-black hover:text-red-400"
                      }`}
                  >
                    {tab.category}
                    <span
                      className={`absolute left-0 -bottom-px h-0.5 bg-red-600 transition-all duration-300 ${activetechnologies === index ? "w-full" : "w-0"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            {/* Har tab ka content HTML mein (Google parh sake), sirf active nazar aata hai */}
            {technologies.map((tab, tabIndex) => (
              <div
                key={tabIndex}
                className={activetechnologies === tabIndex ? "flex flex-wrap justify-center gap-1 sm:gap-4" : "hidden"}
              >
                {tab.items.map((item, index) => (
                  <div
                    key={index}
                    className="w-[49%] sm:w-[31%] md:w-[23%] lg:w-37.5 bg-white shadow-md p-4 flex flex-col items-center hover:shadow-xl transition-all duration-300"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={56}
                      height={56}
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                    />
                    <h3 className="mt-3 text-sm sm:text-base font-medium text-center">
                      {item.name}
                    </h3>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-red-50 px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <Image
                src="/images/letdiscuss-icon.webp"
                alt="Talk to the DevApp Grid team"
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />
              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                We Are a Team of Talented, Experienced, and Certified Designers
                and Developers
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                Let us build something extraordinary.
              </p>

              {/* Contact Box */}
              <div className="flex justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <div className="flex items-center justify-center gap-2 text-center lg:text-left break-all">
                    <div
                      className="w-6 h-6 bg-red-600"
                      style={{
                        maskImage: "url(/icons/email-icon.svg)",
                        maskRepeat: "no-repeat",
                        maskSize: "contain",
                        WebkitMaskImage: "url(/icons/email-icon.svg)",
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                      }}
                    ></div>
                    <a href="mailto:info@DevAppgrid.com" className="font-medium text-sm sm:text-base hover:text-red-700">
                      info@DevAppgrid.com
                    </a>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-center lg:text-left">
                    <div
                      className="w-6 h-6 bg-red-600"
                      style={{
                        maskImage: "url(/icons/phone-icon.svg)",
                        maskRepeat: "no-repeat",
                        maskSize: "contain",
                        WebkitMaskImage: "url(/icons/phone-icon.svg)",
                        WebkitMaskRepeat: "no-repeat",
                        WebkitMaskSize: "contain",
                      }}
                    ></div>
                    <span className="font-medium text-sm sm:text-base leading-6">USA:</span>
                    <a href="tel:+18669788570" className="font-medium text-sm sm:text-base leading-6 hover:text-red-700">
                      +1 (866) 978-8570,
                    </a>
                    <a href="tel:+13237477192" className="font-medium text-sm sm:text-base leading-6 hover:text-red-700">
                      +1 (323) 747-7192
                    </a>
                  </div>
                </div>
              </div>

              <Link
                href="/contact-us"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3  transition cursor-pointer"
              >
                Hire Dedicated Developers
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>

        <section>
          <div className="text-center max-w-5xl mx-auto space-y-5 mt-15 mb-10 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-black">
              Offshore Web, Software, and Mobile Development Company
            </h2>
            <p>
              DevApp Grid is the best mobile application development company in Los Angeles,
              with over 10 years of experience and a wide variety of successful applications
              and software services.
            </p>
          </div>
        </section>
        <section>
          <div className="flex flex-wrap justify-center gap-7 mt-24 mb-10">
            {stats.map((item, index) => (
              <div
                key={index}
                className="relative w-full sm:w-70 lg:w-35 rounded-2xl border border-[#E7E7E7] bg-white px-6 pt-10 pb-6"
              >
                {/* Floating Icon */}
                <div className="absolute -top-8 right-0 w-15.5 h-15.5 rounded-2xl border border-[#E7E7E7] bg-white flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={`${item.value} ${item.line1 ?? ""} ${item.line2 ?? ""}`.trim()}
                    loading="lazy"
                    className="w-11 h-11 object-contain"
                  />
                </div>

                {/* Text Container */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-black leading-none">
                    {item.value}
                  </h3>

                  <p className="text-sm leading-tight text-black">
                    {item.line1}
                    <br />
                    {item.line2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section>
          <div className="text-center max-w-5xl mx-auto space-y-5 mt-10 mb-10 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-black">
              Industries We Cater To
            </h2>
            <p>
              With years of experience and a diverse portfolio of applications across
              different industries, we haven’t limited ourselves to just one sector. Our
              journey has taken us beyond industry boundaries, allowing us to develop
              solutions for businesses with different goals, challenges, and requirements.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-1 mt-8 sm:mt-12">
            {industries.map((item, index) => (
              <div
                key={index}
                className="relative h-40 sm:h-56 md:h-72 overflow-hidden group cursor-pointer"
              >
                <Image
                  src={item.bgImage}
                  alt={`${item.title} app development`}
                  width={1200}
                  height={800}
                  sizes="100vw"
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/50 transition"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white shadow-lg flex items-center justify-center">
                    <Image
                      src={item.icon}
                      alt={`${item.title} icon`}
                      width={40}
                      height={40}
                      className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 text-white font-bold text-sm sm:text-lg md:text-xl text-center w-full px-2">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="text-center max-w-6xl mx-auto space-y-4 mt-15 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black">
              Why Choose Us for Dating App Development?
            </h2>
            <p className="text-black text-sm md:text-base leading-relaxed">
              Our dedicated developers blend dating app development expertise with advanced
              matchmaking technology, client-focused design, scalable architecture, and
              security engineering. Launching a dating app in a market dominated by
              established platforms takes more than chats, swipes, and profiles. Here is
              what we bring:
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-3 sm:px-5 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {whyCards.map((service, index) => (
              <div
                key={index}
                className="border border-gray-200 p-6 sm:p-8 transition-all duration-300 hover:border-red-600 hover:shadow-lg"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  width={64}
                  height={64}
                  className="w-12 h-12 sm:w-16 sm:h-16 object-contain mb-4 sm:mb-6"
                />

                <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4">
                  {service.title}
                </h3>

                <p className="text-black leading-7 sm:leading-8 text-sm sm:text-base md:text-lg">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="space-y-4 text-sm md:text-base text-black leading-relaxed text-center px-5">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-6 leading-snug">
              Client Testimonials
            </h2>
            <p>
              As a dating app development company, our purpose has always
              centered on putting customer satisfaction first. Here is what
              some of our clients have to say about our services.
            </p>
          </div>
        </section>
        <section className="w-full max-w-6xl mx-auto px-4 py-12">
          <div className="relative bg-white border border-red-300 p-8 md:p-10  shadow-sm hover:border-red-600 transition-all duration-300">
            <div className="absolute top-0 left-0 bottom-0  z-10" />

            {/* Swiper Slider Component */}
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              loop={true}
              className="w-full"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-full border border-gray-200 p-1 flex items-center justify-center bg-gray-50 shrink-0">
                        <img
                          src={item.image}
                          alt={`${item.name} – client review`}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-full"
                          onError={(e) => {
                            e.target.src =
                              "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg";
                          }}
                        />
                      </div>

                      <div>
                        <h4 className="text-lg font-bold text-black mb-1">
                          {item.name}
                        </h4>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              className="w-5 h-5 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Review Text */}
                    <p className="text-black text-base md:text-lg leading-relaxed mb-8 max-w-4xl font-normal">
                      {item.review}
                    </p>

                    {/* Google Verified Branding */}
                    <div className="space-y-1 pb-2 md:pb-0">
                      <span className="text-xs text-black font-medium block">
                        verified
                      </span>
                      <img
                        src={item.verifiedImage}
                        alt="Verified Google review"
                        className="h-7 object-contain"
                        onError={(e) => {
                          e.target.src =
                            "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg";
                        }}
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="absolute bottom-8 right-8 md:bottom-10 md:right-10 flex items-center gap-2 z-20">
              <button
                className="custom-prev bg-red-700 hover:bg-red-600 text-white p-3 rounded-none transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Previous Slide"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                className="custom-next bg-red-700 hover:bg-red-600 text-white p-3 rounded-none transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Next Slide"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
        <section>
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-4 mt-2">
              Frequently Asked Questions
            </h2>

            <p className="mt-8 mb-10 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 text-center faq px-5">
              Here are answers to the questions our clients ask us most often
              about dating app development.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {faqsData.map((faq, index) => {
              const isOpen = open === index;

              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    className="w-full flex justify-between items-center gap-4 px-5 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`shrink-0 transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : "rotate-0"
                        }`}
                    >
                      <ChevronDown size={22} />
                    </span>
                  </button>

                  {/* Smooth FAQ Content */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 text-[16px] leading-8 text-black">
                        {faq.answer}
                      </div>
                      {faq.points && (
                        <ul className="mt-5 space-y-4">
                          {faq.points.map((point, i) => (
                            <li
                              key={i}
                              className="flex gap-3 text-[17px] leading-8 text-black items-center m-0"
                            >
                              <ChevronRight
                                size={18}
                                className="mt-1 text-black shrink-0"
                              />

                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <section>
          <div className="text-center max-w-5xl mx-auto space-y-4 mt-3 mb-10 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-black ">
              Have Something in Mind? Let's Talk
            </h2>
            <p>
              Explore DevApp Grid’s services and the development process we
              follow for mobile app and software projects, and see what our
              clients say about working with us. Then start a conversation
              and let’s turn your next great idea into reality together.
            </p>
          </div>
        </section>
        <div className="mb-2.5 pb-2">
          <ContactForm />
        </div>
      </div>
      <section className="mb-5 overflow-hidden">
        <div className="marquee">
          <div className="marquee-content">
            {[...partners, ...partners].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="w-35 h-17.5 sm:w-42.5 sm:h-20 md:w-55 md:h-23.75 bg-white border border-gray-200 rounded-md shadow-sm flex items-center justify-center p-3 shrink-0"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}