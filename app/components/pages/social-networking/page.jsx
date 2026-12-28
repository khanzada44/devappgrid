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
  slides,
  ServiceSectionData,
  portfolioSlides,
  technologies,
  stats,
  industries,
  faqsData,
  testimonials,
} from "../../../../utils/data";
import { useRouter } from "next/navigation";

import { healthcareFeatures, services } from "./data";
import Image from "next/image";

// Images data files se aati hain, text yahan hai
const imageAt = (list, i) => list[i % list.length]?.image;

const platformFeatures = [
  {
    title: "Custom Social Networking Platforms",
    description:
      "We create social networking platforms from scratch with your business idea, target audience, and community needs in mind. From how users connect through following, friend requests, and groups to the content they see in their feed, every feature is planned around the way you want your platform to work. We also design a unique interface that matches your brand image and is easy to use.",
  },
  {
    title: "Onboarding, Profiles & Follow System",
    description:
      "Our developers configure email, phone, and social logins, ask for members’ interests at signup, and suggest who to follow. Members choose whether to make their profiles public or private.",
  },
  {
    title: "Real-Time Chat and Member Protection",
    description:
      "We implement direct messages and group chat with typing indicators and read receipts. If somebody goes too far, members can block or report that person.",
  },
  {
    title: "Posts, Stories, Short Videos, and Reactions",
    description:
      "We engineer photo and video uploads, stories, short-video feeds, likes, comments, shares, hashtags, and @mentions to make every post a discussion starter.",
  },
  {
    title: "Feeds and Streaming Media",
    description:
      "Photos and videos are heavy on feeds and can slow down the experience for people who are scrolling. We optimize media and use caching techniques to keep feeds running smoothly.",
  },
];

const featureSlides = [
  {
    title: "User Profiles and Account Management",
    description:
      "We develop profile systems that give users a personal space to represent themselves and manage their social presence. Our developers create easy-to-use account features where members can update their information, manage preferences, and control how others view their profiles.",
    points: [
      "Custom User Profiles: Add profile photos, bios, interests, personal details, and other information relevant to your platform.",
      "Account Registration and Login: Develop secure sign-up and login flows with options such as email, phone number, and social login.",
      "Privacy Settings: Allow users to manage profile visibility, control who can contact them, and set their account preferences.",
      "Profile Verification: Implement verification options to help users identify authentic profiles and build trust within the community.",
    ],
  },
  {
    title: "Content Creation and Sharing",
    description:
      "Give users the tools to express themselves and share content with their communities. Our developers build content-sharing functionality that supports different media formats and makes publishing, browsing, and interacting with posts straightforward.",
    points: [
      "Post and Media Uploads: Enable users to publish text, photos, videos, stories, and other supported content.",
      "Interactive Feed Development: Create personalized feeds that display posts, updates, and content based on the platform’s requirements.",
      "Likes, Comments, and Reactions: Add interaction options so users can respond to posts, share opinions, and engage with other members.",
      "Content Editing and Management: Let users edit or delete their posts while providing suitable controls for managing published content.",
    ],
  },
  {
    title: "Real-Time Communication and Social Interaction",
    description:
      "Make communication a central part of your social networking application with features that help users stay connected. We develop messaging and interaction systems that allow members to communicate privately, receive updates, and maintain conversations within the app.",
    points: [
      "One-to-One Messaging: Develop private chat functionality for direct conversations between users.",
      "Group Chats: Allow multiple members to communicate together through shared conversations.",
      "Voice and Video Calling: Integrate calling functionality to support live communication where required.",
      "Push Notifications: Set up alerts for new messages, friend requests, comments, mentions, and other important activities.",
    ],
  },
  {
    title: "Community Building and User Engagement",
    description:
      "Help users discover people with similar interests and become part of active communities. Our developers build community-focused features that make it easier to create groups, find relevant members, organize discussions, and manage interactions across the platform.",
    points: [
      "Groups and Communities: Develop public or private groups where members can join, share content, and participate in discussions.",
      "People and Content Discovery: Add search and filtering options to help users find profiles, communities, and topics of interest.",
      "Events and Activity Management: Include features for creating events, sharing details, and allowing users to participate.",
      "Admin and Moderation Tools: Build reporting, content review, user management, and moderation controls to help administrators maintain the community.",
    ],
  },
].map((item, i) => ({ ...item, id: i + 1, image: imageAt(slides, i) }));

const whyCards = [
  {
    title: "Product Planning",
    description:
      "We begin by understanding your business objectives, target audience, and proposed app functionality. This helps us define a practical development scope and prioritize the features that matter most to your product.",
  },
  {
    title: "The Right Technology",
    description:
      "Different social platforms require different technical approaches. We consider your required features, device compatibility, integrations, and development goals before selecting suitable technologies.",
  },
  {
    title: "User-Friendly Interface Design",
    description:
      "A complicated interface can make it difficult for users to participate in a social platform. We focus on clear navigation, consistent layouts, and accessible interactions to make important features easier to use.",
  },
  {
    title: "Development Support",
    description:
      "Your application may need additional features as your business develops. We consider maintainability and future requirements when planning the application structure and development approach.",
  },
  {
    title: "Application Performance",
    description:
      "People want social applications that work well and do not hang when browsing content or opening other users’ profiles. We pay attention to application performance throughout development.",
  },
  {
    title: "Real User Needs",
    description:
      "We do not add features for the sake of it. We analyze what your audience actually needs, such as messaging, content feeds, communities, notifications, and account settings.",
  },
  {
    title: "Flexible Engagement",
    description:
      "You can choose how involved our developers are. Whether you want a whole team or only part of one, we can arrange this based on your project scope.",
  },
  {
    title: "Post-Launch Assistance",
    description:
      "Releasing your application is just one step in its life cycle. You will face new requirements and may need technical changes, new features, integrations, and performance improvements. Let’s discuss what comes next.",
  },
].map((item, i) => ({ ...item, image: imageAt(services, i) }));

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

export default function SocialMedia() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("driver");
  const [activetechnologies, setActivetechnologies] = useState(0);
  const [open, setOpen] = useState(-1);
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
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });
  // Data Array (Component ke bahar ya andar define karein)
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
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-snug bg-linear-to-r from-red-500 via-red-800 to-red-900 bg-clip-text text-transparent">
                Social Media App Development Firm
                <br className="hidden sm:block" />
                for Bespoke Networking Apps
              </h1>
              <p className="text-base md:text-lg leading-relaxed text-black">
                You already know who you want to bring together. We design the app that does
                it. DevApp Grid is a social media app development firm, and our team takes
                care of your feed, profiles, chat, notifications, and admin panel for iOS and
                Android so that you can concentrate on your user base.
              </p>

              <p className="text-base md:text-lg leading-relaxed text-black">
                Now, imagine the first member of your community. They download the app, open
                it, and look around. Is there anyone to follow? Is there anything interesting
                to read? Is it easy to say hello? If the answer is no, they might not return.
                We take this moment seriously. That is why we build in follow suggestions from
                day one, a convenient post button, and notifications whenever a user receives
                a reply.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-6">
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-6 py-3 transition duration-200 shadow-md"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 bg-white text-black border border-red-300 hover:border-red-400 font-semibold px-6 py-3 transition duration-200 shadow-sm"
                >
                  See Our Work
                  <ArrowRight className="w-4 h-4 text-black transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative pt-6 pr-4">
              <div className="relative bg-[#F7F8FA] border border-red-100/60  p-6 md:p-8 w-full shadow-lg">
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
                    <label htmlFor="sn-name" className="sr-only">Name</label>
                    <input
                      id="sn-name"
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
                    <label htmlFor="sn-email" className="sr-only">Email</label>
                    <input
                      id="sn-email"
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
                    <label htmlFor="sn-phone" className="sr-only">Phone</label>
                    <input
                      id="sn-phone"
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
                    <label htmlFor="sn-message" className="sr-only">Project details</label>
                    <textarea
                      id="sn-message"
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
                      className="text-xs md:text-sm font-semibold text-black cursor-pointer"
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
        <section>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 px-5">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 leading-snug">
                Social Networking Apps Engineered to Grow Your Business
              </h2>
              <p className="text-sm md:text-base text-black max-w-6xl mx-auto leading-relaxed">
                Our certified developers at DevApp Grid, a trusted mobile app
                development company in the USA, build powerful, purpose-driven
                social media solutions for businesses of every size. Backed by
                deep software integration, cross-platform compatibility, and
                flawless performance, every app we deliver sets a new standard
                for user experience.
              </p>
              <br />
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-10">
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/solutions/Social-Networking/social-app-dev-right.webp"
              alt="Social networking apps engineered to grow your business"
              width={600}
              height={600}
              className="w-full max-w-md h-auto object-cover"
            />
          </div>

          <div className="flex flex-col gap-y-6 px-5">
            {platformFeatures.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <ChevronRight className="w-4 h-4 text-black shrink-0 mt-1" />
                <p className="text-sm md:text-base text-black leading-relaxed">
                  <strong className="font-semibold text-black">
                    {item.title}:
                  </strong>{" "}
                  {item.description}
                </p>
              </div>
            ))}
            <div className="">
              <Link
                href="/lets-talk"
                className="group inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-7 py-3 transition duration-200 shadow-md"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        <section className="w-full max-w-6xl mx-auto md:py-16 px-5">
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-black">
              Social Networking App Features
            </h2>
            <p className="text-black text-sm md:text-base max-w-6xl mx-auto">
              The social networking applications we develop offer the features people expect
              from the latest community apps, such as full profiles, feeds, chat, and
              intelligent notifications.
            </p>
          </div>
        </section>
        <div className="mb-10 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {healthcareFeatures.map((feature) => (
            <div
              key={feature.id}
              className="border border-gray-200 rounded-md bg-white hover:shadow-lg transition-all duration-300 p-8 flex flex-col items-center justify-center text-center min-h-42.5"
            >
              <Image
                src={feature.icon}
                alt={feature.title}
                width={56}
                height={56}
                className="w-14 h-14 object-contain"
              />

              <h3 className="mt-5 text-base md:text-lg font-semibold text-black">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
        <section className="w-full bg-red-50 py-16 px-6 font-sans mt-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="mb-6 relative w-16 h-16 flex items-center justify-center">
              <Image
                src="/images/letdiscuss-icon.webp"
                alt="Talk to the DevApp Grid team"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 leading-tight">
              Ready to Get Started?
            </h2>
            <p className="text-sm md:text-base text-black max-w-2xl mb-8 leading-relaxed">
              Send your requirements to:
            </p>
            <div className="w-full max-w-2xl bg-red-50 border border-red-600 rounded-sm py-4 px-6 mb-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm md:text-base font-bold text-black">
                <a
                  href="mailto:info@DevAppgrid.com"
                  className="inline-flex items-center gap-1.5 transition-colors"
                >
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
                  <span>info@DevAppgrid.com</span>
                </a>

                <span className="text-black font-normal">or</span>
                <div className="inline-flex items-center gap-1.5 flex-wrap justify-center">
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
                  <span>USA :</span>
                  <a href="tel:+18669788570" className=" transition-colors">
                    +1 (866) 978-8570,
                  </a>
                  <a
                    href="tel:+13237477192"
                    className=" transition-colors"
                  >
                    +1 (323) 747-7192
                  </a>
                </div>
              </div>
            </div>
            <div>
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-7 py-3 transition duration-200 shadow-md"
              >
                Let’s Talk
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 px-4 max-w-5xl mx-auto font-sans text-center text-black">
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-black mb-6">
              Various Types of Social Networking Applications
            </h2>

            <div className="space-y-6 text-sm md:text-base leading-relaxed text-black max-w-7xl mx-auto">
              <p>
                There are various types of social networking applications, based on how they
                are used and who uses them. Some of the applications we develop bring together
                people who share common interests to discuss and exchange information with one
                another.
              </p>

              <p>
                We also develop networking applications for the corporate sector that help
                people make useful contacts and communicate with the right people. These can
                include professional profiles, business networking, direct messaging,
                connection requests, industry groups, and content sharing. We also build
                corporate social networks that help employees exchange updates, collaborate
                with colleagues, and stay connected within their organizations.
              </p>

              <p>
                Our development services also include media-sharing and interest-based social
                networks created with the intended audience in mind. From apps for sharing
                photos and videos to those that connect fans and creators, or communities
                based on hobbies, education, travel, or local networks, we design applications
                that bring people together.
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-extrabold text-black mb-4">
              Endeavors That Make Us Proud
            </h3>

            <p className="text-sm md:text-base leading-relaxed text-black max-w-5xl mx-auto">
              Our social networking app development work is focused on creating
              practical, engaging, and user-centered digital experiences. From
              community platforms and content-sharing apps to messaging and
              corporate social tools, we build applications designed to deliver
              meaningful value to users and support long-term business growth.
            </p>
          </div>
        </section>
        <section className="py-10">
          <div className="mx-auto max-w-7xl">
            <Swiper
              className="portfolio-swiper"
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              autoplay={{
                delay: 30000,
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
                            <ChevronRight size={18} className="shrink-0" />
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

          <style>{`
              .portfolio-swiper .swiper-pagination-bullet {
                background-color: #cbd5e1 !important;
                opacity: 1 !important;
              }

              .portfolio-swiper .swiper-pagination-bullet-active {
                background-color: #dc2626 !important;
              }
            `}</style>
        </section>

        <section className="w-full max-w-7xl mx-auto  space-y-16">
          {/* Top CTA Banner Box */}
          <div className="bg-red-50 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black leading-tight">
                More Than Posts and Scrolling. See Our Social Media App Development Projects.
              </h2>
              <p className="text-black text-sm md:text-base leading-relaxed">
                Every social media platform has its own way of helping people meet. Get a
                closer look at our portfolio to see the different navigation, discovery, and
                communication features we’ve developed.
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

        <div className="text-center max-w-6xl mx-auto space-y-4 mt-15 px-5">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black">
            The Tech Stack Behind Modern Social Media Platforms
          </h2>
          <p className="text-black text-sm md:text-base leading-relaxed">
            You don’t have to worry about the technology. We choose the development
            frameworks, APIs, cloud-based services, and modern databases that keep your
            social media platform running smoothly.
          </p>
        </div>
        <section>
          <div className="max-w-7xl mx-auto mt-10 mb-10 px-5">
            {/* Tabs */}
            <div className="flex justify-center mb-10 ">
              <div className="flex flex-wrap gap-8 border-b border-red-300">
                {technologies.map((tab, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-pressed={activetechnologies === index}
                    onClick={() => setActivetechnologies(index)}
                    className={`relative py-4 text-lg transition-all duration-200 cursor-pointer ${
                      activetechnologies === index
                        ? "text-red-600 font-semibold"
                        : "text-black hover:text-red-600"
                    }`}
                  >
                    {tab.category}
                    <span
                      className={`absolute left-0 -bottom-px h-0.5 bg-red-700 transition-all duration-300 ${
                        activetechnologies === index ? "w-full" : "w-0"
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

        <section className="w-full bg-red-50 py-16 px-6 font-sans mt-10">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="mb-6 relative w-16 h-16 flex items-center justify-center">
              <Image
                src="/images/letdiscuss-icon.webp"
                alt="Talk to the DevApp Grid team"
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 leading-tight">
              Looking to Hire a Dedicated Team?
            </h2>
            <p className="text-sm md:text-base text-black max-w-2xl mb-8 leading-relaxed">
              We are a team of talented, experienced, and certified designers and
              developers. Let us build something extraordinary.
            </p>
            <div className="w-full max-w-2xl bg-red-50 border border-red-600 rounded-sm py-4 px-6 mb-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm md:text-base font-bold text-black">
                <a
                  href="mailto:info@DevAppgrid.com"
                  className="inline-flex items-center gap-1.5 transition-colors"
                >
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
                  <span>info@DevAppgrid.com</span>
                </a>

                <span className="text-black font-normal">or</span>
                <div className="inline-flex items-center gap-1.5 flex-wrap justify-center">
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
                  <span>USA :</span>
                  <a href="tel:+18669788570" className=" transition-colors">
                    +1 (866) 978-8570,
                  </a>
                  <a
                    href="tel:+13237477192"
                    className=" transition-colors"
                  >
                    +1 (323) 747-7192
                  </a>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div>
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-7 py-3 transition duration-200 shadow-md"
              >
                Let’s Talk
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        <section>
          <div className="text-center max-w-1xl mx-auto space-y-5 mt-15 mb-10 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-black">
              A Los Angeles Software Company With an Offshore Team
            </h2>
            <p>
              DevApp Grid is based in Los Angeles, USA, with an offshore development team.
              We build mobile apps, websites, and custom software.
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
          <div className="text-center max-w-6xl mx-auto space-y-4 mt-4 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black">
              Why Choose DevApp Grid for Social Networking App Development?
            </h2>
            <p className="text-black text-sm md:text-base leading-relaxed">
              Choosing an app development partner involves more than comparing technologies
              or development costs. You need a team that understands your product
              requirements, communicates clearly, and can turn your plans into a working
              application. At DevApp Grid, we focus on the development decisions that affect
              your app’s usability, functionality, and future maintenance.
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-3 sm:px-5 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 sm:gap-6">
            {whyCards.map((service, index) => (
              <div
                key={index}
                className="border border-gray-200 p-6 sm:p-8 transition-all duration-300 hover:border-red-600  hover:shadow-lg"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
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
            <h2 className="text-2xl md:text-4xl font-bold text-black mb-6 leading-snug">
              Client Testimonials
            </h2>
            <p>
              As a social networking app development company, our purpose has
              always centered on putting customer satisfaction first. Here is
              what some of our clients have to say about our services.
            </p>
          </div>
        </section>
        <section className="w-full max-w-6xl mx-auto px-4 py-12">
          <div className="relative bg-white border border-red-300 p-8 md:p-10  shadow-sm hover:border-red-600 transition-all duration-300">
            <div className="absolute top-0 left-0 bottom-0  z-10" />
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
                      {/* Avatar Circle */}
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
                        {/* Stars */}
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
                    <p className="text-black text-base md:text-lg leading-relaxed mb-8 max-w-4xl font-normal">
                      {item.review}
                    </p>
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

            {/* STATIC NAVIGATION BUTTONS (Outside Swiper, inside Outer Card) */}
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
              about social networking app development.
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
          <div className="text-center max-w-1xl mx-auto space-y-4 mt-3 mb-10 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-black">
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