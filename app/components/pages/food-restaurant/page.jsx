"use client";
import { useState, useRef } from "react";
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Star,
  Paperclip,
} from "lucide-react";
import { ArrowRight, ArrowLeft, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import ContactForm from "../../contactForm/ContactForm";
import { submitContactForm } from "@/services/send-call-request";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useRouter } from "next/navigation";
import {
  slides,
  ServiceSectionData,
  portfolioSlides,
  technologies,
  services,
  tabs,
  appData,
} from "./data";
import {
  partners,
  stats,
  industries,
  testimonials,
  faqsData
} from "../../../../utils/data";
import Image from "next/image";

// Images data files se aati hain, text yahan hai
const imageAt = (list, i, key = "image") => list[i % list.length]?.[key];

const heroPoints = [
  {
    title: "Direct Food Ordering",
    description:
      "Let your customers check out the menu, select meals, add their own notes, and place an order right from your restaurant app.",
  },
  {
    title: "Menu and Food Item Management",
    description:
      "Let your restaurant staff manage dishes, descriptions, prices, and ordering options.",
  },
  {
    title: "Order Management",
    description:
      "Make it easy for your restaurant staff to verify orders and track them throughout fulfillment.",
  },
];

const revenueFeatures = [
  {
    title: "Customer Retention Through Promotions",
    description:
      "Our restaurant apps give you tools to create discount codes, deals, referrals, and rewards. These incentives encourage customers to come back again and again.",
  },
  {
    title: "Ordering and Payment Flexibility",
    description:
      "Give customers options for pickup and delivery orders, and payment options such as cards, digital wallets, and cash on delivery, according to the needs of your business.",
  },
  {
    title: "Customer Communication",
    description:
      "Keep in touch with customers through notifications about new menu items, deals, and special offers. Personalized messages help bring customers back and keep your restaurant in mind.",
  },
  {
    title: "Insights Into Sales and Orders",
    description:
      "Add valuable tools to your restaurant app that give owners insights into orders and sales to support their business operations.",
  },
];

const featureSlides = [
  {
    title: "Efficient Menu Management",
    description:
      "Keep your restaurant menu updated, presentable, and easy to read and manage from a single dashboard. DevApp Grid’s food delivery application development solutions help you modify dishes, change prices, manage item options, and track availability without complex steps. Your customers always have clear information about what to choose when ordering.",
    points: [
      "Instant Menu Updates: Add dishes to the menu, change their prices, edit their descriptions, or delete them with just a click from the dashboard.",
      "Dish Categorization: Organize your dishes into categories and sub-categories, and create options like size, toppings, additional ingredients, and combinations.",
      "Item Availability Management: Mark items as available, out of stock, or unavailable. The status is clearly visible in the app and helps avoid orders for unavailable items.",
      "Menu Performance: Analyze popular items, the most selected options, and order performance through reports, so managers know their customers’ preferences and make better menu decisions.",
      "Customer Rewards: Offer loyalty points, discounts, special offers, and incentives that customers can earn and use to their advantage.",
    ],
  },
  {
    title: "Efficient Inventory Management",
    description:
      "Monitor your ingredients, stock levels, and supplies in one place. With our restaurant application services, it is easy to manage stock levels, keep records of supplies, and determine which products need replenishment, so your kitchen remains stocked.",
    points: [
      "Stock Level Monitoring: Monitor ingredients and supplies from the inventory dashboard. Your employees can identify products running low before it affects kitchen operations.",
      "Low Stock Alerts: Set minimum stock levels for your ingredients and get alerts when your supply falls below the set level.",
      "Ingredient Tracking: Track the ingredients required for each menu item and how stock changes as orders are processed, and highlight any wastage.",
      "Supplier Management: Manage your suppliers, track purchases, and go through your supply orders easily.",
      "Inventory Reports: See stock movement, ingredient usage, and wastage in reports that help owners identify the most commonly used supplies and wastage issues.",
    ],
  },
  {
    title: "Native iOS and Android Applications for Restaurants",
    description:
      "Your target audience uses different phones and devices, so it is important that your app works on both Android and iOS. Our restaurant application developers create native iOS and Android applications that give customers an easy, functional experience while browsing the menu, placing orders, checking out, and making payments.",
    points: [
      "iOS Development: Our developers create applications that follow iOS standards, with UI/UX that meets Apple’s design requirements and helps users navigate and complete payments easily.",
      "Android Development: We create native Android applications that support various devices and screen sizes and help users browse and place their orders without any hurdles.",
      "App Design: Our creative designers always keep an eye on functionality. Navigation from the menu to checkout is designed to feel effortless for your customers.",
      "Mobile Device Features: Our developers integrate features such as location services for delivery addresses, order push notifications, camera access, and chat.",
    ],
  },
  {
    title: "An App Experience That Will Bring Customers Back",
    description:
      "When your app is convenient and easy to use, customers have a good reason to return. At DevApp Grid, we make sure that the UI/UX design of every page is simple and user-friendly.",
    points: [
      "Easy Navigation: Help customers search for food items, find information, and browse categories easily.",
      "Attractive Food Display: Display your cuisines and dishes with high-quality images, accurate pricing, and authentic titles and descriptions.",
      "Simple Checkout: Give your app a simple, clean checkout that does not ask for unnecessary information.",
      "Consistent Design: Use a consistent color theme, font styles, buttons, layout hierarchy, alignment, and icons to create a luxurious and sophisticated look.",
      "Smooth Interaction: Make common tasks easy, such as adding an item to the cart, changing the quantity, and reviewing the order status.",
    ],
  },
].map((item, i) => ({ ...item, id: i + 1, image: imageAt(slides, i) }));

const serviceSections = [
  {
    title: "Why Invest in a Restaurant Application?",
    description:
      "A restaurant’s own application lets customers explore popular meals and the signature menu, place orders, and complete transactions without any third-party website. Having an app gives you more control over the ordering channel while giving customers an easier experience. Benefits of the investment for your restaurant include:",
    features: [
      "Improved Brand Recognition: Your restaurant’s app and brand name are easily available on your customers’ mobile devices.",
      "More Efficient Ordering: Customers can view the menu, customize their orders, and choose delivery or pickup.",
      "Less Stress at the Counter: Reduce manual order-taking so your employees can concentrate on cooking.",
      "Diverse Payment Options: Accept cash, debit and credit cards, and compatible NFC payments such as Apple Pay.",
      "Insightful Data: Get data on the most ordered dishes.",
    ],
  },
  {
    title: "Technology Beyond the App: Working Together Behind Your Restaurant",
    description:
      "Your restaurant application needs to blend in with the other software you already use rather than making your business dependent on one more standalone platform. DevApp Grid’s restaurant app development solutions connect customer interaction, business software, and your brand.",
    features: [
      "CRM & Backend Integration: Integrate your current CRM and business software to keep customer data and other information synchronized.",
      "Timely Customer Notifications: Update customers about changes in opening times, new menu items, and other restaurant news directly from the app.",
      "Branding Through the App: Keep your restaurant brand consistent through all customer interactions with a branded application.",
    ],
  },
].map((item, i) => ({
  ...item,
  imageUrl: imageAt(ServiceSectionData, i, "imageUrl"),
  imageAlt: item.title,
}));

const whyCards = [
  {
    title: "Custom Development",
    description:
      "A takeaway restaurant and a large dining establishment need different apps. We consider the services and operations in your restaurant, as well as your project requirements, to develop suitable functionality.",
  },
  {
    title: "Security",
    description:
      "A restaurant application processes customer profiles, contact information, order history, and payments, and all of it needs protection. During development, we address data storage, user authorization, and the handling of sensitive information.",
  },
  {
    title: "Compatibility",
    description:
      "Your customers should be able to use your app on phones running different operating systems. We develop for Android and iOS with the specifics of each platform in mind, adjusting everything from screen layout to device behavior so your app functions properly.",
  },
  {
    title: "Communication",
    description:
      "It is important for you to know how your project is progressing. We keep in touch throughout development, discuss important issues, and update you as each section of your app takes shape.",
  },
  {
    title: "Testing",
    description:
      "Your application has to perform correctly day after day. We test important features such as browsing the menu, choosing items, ordering, paying, and connecting to external services, so problems can be solved before the application is launched.",
  },
  {
    title: "Support",
    description:
      "Our work does not need to stop once the application is live. When your restaurant starts using it, you may need technical assistance to fix bugs or modify the application according to your requirements.",
  },
  {
    title: "Cost Planning",
    description:
      "The cost of the application depends on the functionality you need. We evaluate the features, platforms, integrations, and total effort before giving an estimate, so it is clear where the developers’ effort will go.",
  },
  {
    title: "Teamwork",
    description:
      "Successful development is based on understanding the project, not just doing tasks. Our developers work according to the demands of your project and coordinate the different parts of the development process.",
  },
].map((item, i) => ({ ...item, image: imageAt(services, i) }));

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

// Contact box: email + dono phone numbers clickable
function ContactLinks() {
  return (
    <>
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
        <a href="mailto:info@DevAppgrid.com" className="font-medium text-sm sm:text-base hover:text-red-600">
          info@DevAppgrid.com
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 text-center lg:text-left">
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
        <a href="tel:+18669788570" className="font-medium text-sm sm:text-base leading-6 hover:text-red-600">
          +1 (866) 978-8570
        </a>
        <span>,</span>
        <a href="tel:+13237477192" className="font-medium text-sm sm:text-base leading-6 hover:text-red-600">
          +1 (323) 747-7192
        </a>
      </div>
    </>
  );
}

export default function FoodOrdering() {
  const [activetechnologies, setActivetechnologies] = useState(0);
  const [open, setOpen] = useState(-1);
  const [activeTab, setActiveTab] = useState("customer");
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const router = useRouter();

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
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);




const handleChange = (e) => {
    const { name } = e.target;
    const value = name === "phone" ? sanitizePhone(e.target.value) : e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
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
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, file: e.target.files[0] }));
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
                Restaurant App Development
              </h1>

              <h2 className="text-xl md:text-2xl font-bold leading-snug text-black">
                A Better Ordering Experience Starts With the Way Your Restaurant Works
              </h2>

              <p className="text-base md:text-lg leading-relaxed text-black">
                Every restaurant has some kind of order management system for taking customer
                orders, changing them, and processing them for pickup or delivery. DevApp Grid
                provides restaurant app development services for businesses that want to
                handle all of this through a dedicated app.
              </p>

              <p className="text-base md:text-lg leading-relaxed text-black">
                Our restaurant mobile app development considers both sides of the ordering
                process. Your customers should be able to find a meal, select it, and order
                without any complications, and your team should be able to receive every order
                with its details.
              </p>

              <ul className="mt-8 space-y-5 text-lg">
                {heroPoints.map((item) => (
                  <li key={item.title} className="flex items-start gap-2 mb-2">
                    <ChevronRight size={14} className="mt-1.5 shrink-0" />
                    <span>
                      <strong>{item.title}:</strong> {item.description}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-6">
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-6 py-3 transition duration-200 shadow-md"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 bg-white text-black border border-gray-300 hover:border-gray-400 font-semibold px-6 py-3 transition duration-200 shadow-sm"
                >
                  See Our Work
                  <ArrowRight className="w-4 h-4 text-black transition-transform duration-300 group-hover:translate-x-1" />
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
                    <label htmlFor="fd-name" className="sr-only">Name</label>
                    <input
                      id="fd-name"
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
                    <label htmlFor="fd-email" className="sr-only">Email</label>
                    <input
                      id="fd-email"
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
                    <label htmlFor="fd-phone" className="sr-only">Phone</label>
                    <input
                      id="fd-phone"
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
                    <label htmlFor="fd-message" className="sr-only">Project details</label>
                    <textarea
                      id="fd-message"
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

                    <span className="text-gray-500 truncate max-w-full sm:max-w-45">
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
          <div className="max-w-7xl mx-auto px-5">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 leading-snug">
                End-to-End Restaurant App Development, Built to Scale With You
              </h2>

              <p className="text-sm md:text-base max-w-6xl mx-auto leading-relaxed mb-6">
                Creating a restaurant application involves several development layers, and
                each one needs attention to detail in performance, usability, and
                functionality. As a restaurant app development company in Los Angeles, DevApp
                Grid brings these elements together through a structured development process.
              </p>

              <p className="text-sm md:text-base max-w-6xl mx-auto leading-relaxed mb-6">
                We do not just create application screens and basic functions. Our expert
                restaurant application developers plan the application architecture, design
                custom UI/UX, and develop the backend, databases, and APIs so that all the
                layers interact properly with each other. Our technology stack and approach
                depend on the complexity of your project and its future needs.
              </p>

              <p className="text-sm md:text-base max-w-6xl mx-auto leading-relaxed mb-6">
                After development, your application goes through functional testing, payment
                gateway and third-party service integration, data exchange and compatibility
                checks, performance assessment, user authentication checks, and bug fixing.
                The DevApp Grid team works to keep all of the systems running smoothly and up
                to date.
              </p>
            </div>

            <div className="text-center">
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-7 py-3 transition duration-200 shadow-md"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <div className="w-full h-64 sm:h-80 md:h-96  overflow-hidden shadow-sm mt-20">
            <Image
              src="/images/industry/food-restaurant/restaurant-app-full.webp"
              alt="End-to-end restaurant app development"
              width={1200}
              height={800}
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section>
          <div className="max-w-7xl mx-auto px-5">
            <div className="text-center mb-10 mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 leading-snug">
                How Restaurants Are Turning Food Apps Into Real Revenue
              </h2>

              <p className="text-sm md:text-base max-w-7xl mx-auto leading-relaxed mb-6">
                Today, a restaurant doesn’t need to rely only on walk-in customers and orders
                placed through third-party websites. With its own mobile application, it can
                reach more customers directly, showcase its menu, accept orders, and deliver
                to the doorstep. DevApp Grid’s skilled developers help restaurants structure
                their ordering channel and give them better control over the presentation,
                pricing, and marketing of their products.
              </p>

              <p className="text-sm md:text-base max-w-7xl mx-auto leading-relaxed mb-6">
                The benefits become clearer as customers begin placing orders. Restaurants can
                use app-exclusive discounts, reward points, push notifications, and special
                offers to encourage customers to return. These tools make it easier to promote
                new dishes, share deals, and stay connected with existing customers. A
                dedicated mobile app also helps restaurants reduce their reliance on third-
                party ordering platforms and build direct relationships with their customers.
              </p>

              <p className="text-sm md:text-base max-w-7xl mx-auto leading-relaxed mb-6">
                The right mix of features depends on how a restaurant plans to attract
                customers and increase orders. At DevApp Grid, we consider the purpose of each
                feature and how it can contribute to the restaurant’s business goals. Here are
                some features that can help restaurants encourage more orders and increase
                sales:
              </p>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-10">
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/industry/food-restaurant/food-app-dev-left.webp"
              alt="Food delivery app development features"
              width={600}
              height={600}
              className="w-full max-w-md h-auto object-cover"
            />
          </div>

          <div className="flex flex-col gap-y-6 px-5">
            {revenueFeatures.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                {/* Chevron Right Icon */}
                <ChevronRight className="w-4 h-4 text-black shrink-0 mt-1" />

                {/* Text Content */}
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
                href="/contact-us"
                className="group inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-7 py-3 transition duration-200 shadow-md"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
        <section>
          <div>
            <div className="mt-12 md:mt-20 bg-red-50  px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Looking to Hire a Dedicated Team?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                We are a team of talented, experienced, and certified designers
                and developers. Let us build something extraordinary.
              </p>
              <div className="flex justify-center">
                <div className="w-[70%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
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
          <style>{`
            .swiper-pagination-bullet {
              background-color: #cbd5e1 !important;
              opacity: 1;
            }
            .swiper-pagination-bullet-active {
              background-color: #ef4444 !important;
            }
          `}</style>

          <div className="mx-auto max-w-7xl mt-20">
            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              autoplay={{
                delay: 10000,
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
                            <ChevronRight size={22} className=" shrink-0" />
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
                {/* Content Side */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black leading-tight">
                    {item.title}
                  </h2>

                  <p className="text-black text-sm md:text-base leading-relaxed">
                    {item.description}
                  </p>

                  {/* Dynamic Feature List */}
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

        <section>
          <div >
            {/* CTA Box */}
            <div className="mt-12 md:mt-10 bg-red-50 px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Ready to Get Started?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                Let’s improve your dining experiences with custom restaurant app solutions
                from DevApp Grid’s dedicated developers. Send your requirements to:
              </p>

              {/* Contact Box */}
              <div className="flex justify-center">
                <div className="w-[70%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
                </div>
              </div>

              <Link
                href="/contact-us"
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
        <section className="max-w-6xl mx-auto px-4 py-16 text-center font-sans">
          {/* Heading & Subtitle */}
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-3">
            Results That Speak for Themselves
          </h2>
          <p className="text-black text-sm sm:text-base max-w-6xl mx-auto mb-12 leading-relaxed">
            Our team of experienced food app developers has poured serious effort into building
            a range of on-demand, custom-built applications, and the proof is in the response:
            real, positive feedback from real customers.
          </p>

          <div className="max-w-6xl mx-auto p-6 font-sans">
            {/* Navigation Tabs */}
            <div className="flex justify-center  mb-8">
              <div className="border-b border-red-200">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 text-lg font-medium transition-colors duration-200 border-b-2 ${activeTab === tab.id
                      ? "border-red-600 text-red-600 font-semibold"
                      : "border-transparent text-gray-500 hover:text-red-700"
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Grid — har tab ka content HTML mein, sirf active nazar aata hai */}
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={activeTab === tab.id ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" : "hidden"}
              >
                {appData[tab.id]?.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-gray-200 p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow duration-200 min-h-40"
                  >
                    <img src={item.iconPath} alt={`${item.title} icon`} loading="lazy" />

                    <span className="text-black font-medium text-base">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Bottom Centered Row (2 Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Card 10 */}
            <div className="bg-white border border-gray-200  p-8 flex flex-col items-center justify-center min-h-35">
              <img
                src="/images/analytics-h-icn.png"
                alt="Analytics & Reports"
                className="w-10 h-10 object-contain mb-4"
              />
              <h3 className="text-black font-semibold text-sm sm:text-base">
                Analytics & Reports
              </h3>
            </div>

            {/* Card 11 */}
            <div className="bg-white border border-gray-200 p-8 flex flex-col items-center justify-center min-h-35">
              <img
                src="/images/chat-h-icn.png"
                alt="Chat"
                className="w-10 h-10 object-contain mb-4"
              />
              <h3 className="text-black font-semibold text-sm sm:text-base">
                Chat
              </h3>
            </div>
          </div>
        </section>

        <section>
          <div >
            {/* CTA Box */}
            <div className="mt-12 md:mt-10 bg-red-50 px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Customized Restaurant Mobile App Development to Drive Your Restaurant’s
                Success
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                As a top restaurant mobile app development company, DevApp Grid makes dining
                and meal delivery easy and efficient. Send your requirements to:
              </p>

              {/* Contact Box */}
              <div className="flex justify-center">
                <div className="w-[70%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
                </div>
              </div>

              <Link
                href="/contact-us"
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

        <section className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="w-full h-full min-h-87.5 sm:min-h-112.5 relative overflow-hidden shadow-sm">
              <Image
                src="/images/industry/food-restaurant/our-developers.webp"
                alt="Food and restaurant app developers at DevApp Grid"
                width={1200}
                height={800}
                sizes="100vw"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-5 text-black text-sm md:text-base leading-relaxed">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black leading-tight">
                Your Restaurant Has a Unique Style. Your App Should Too.
              </h2>

              <p>
                No two restaurant businesses are identical. Some run several branches, some
                offer several food brands from one location, and others provide dining,
                takeaway, and delivery.
              </p>

              <p>
                The way we develop restaurant apps gives you the freedom to select the
                features, roles, integrations, and app architecture that suit your specific
                needs. You won’t pay for features you don’t need. You will receive an app
                tailored to your current needs and future prospects.
              </p>
            </div>
          </div>
        </section>
        <section className="w-full max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-5xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black px-5">
              What Do You Need for a Restaurant App?
            </h2>

            <div className="space-y-4 text-black text-sm md:text-base leading-relaxed px-5">
              <p>
                One restaurant owner might just need a simple application for ordering meals,
                while another might want customers, kitchen workers, delivery people, and
                managers to use connected apps. Clearly, these projects do not require the
                same effort.
              </p>

              <p>
                When it comes to the cost of restaurant app development, DevApp Grid focuses
                on the software requirements, the systems that should be integrated, and how
                the app will be used after launch. In other words, we evaluate your actual
                project needs to provide an estimate for the development.
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <Link
              href="/request-a-quote"
              className="group inline-flex items-center gap-2.5 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm md:text-base px-7 py-3 transition duration-200 shadow-md"
            >
              Get a Quotation
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="w-full h-64 sm:h-80 md:h-96  overflow-hidden shadow-sm">
            <Image
              src="/images/industry/food-restaurant/healthcare-app-built.webp"
              alt="Food delivery app development cost planning"
              width={1200}
              height={800}
              sizes="100vw"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center max-w-5xl mx-auto space-y-3 pt-6 mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black px-5">
              Endeavors That Make Us Proud
            </h2>
            <p className="text-black text-sm md:text-base leading-relaxed px-5">
              DevApp Grid has earned great feedback for building mobile apps
              that are unique and user-centric. Here are some of the projects
              we are most proud of.
            </p>
          </div>
        </section>
        <section className="w-full">
          <style>{`
        .portfolio-swiper .swiper-pagination-bullet {
          background-color: #cbd5e1;
          opacity: 1;
        }
        .portfolio-swiper .swiper-pagination-bullet-active {
          background-color: #dc2626 !important; /* Red color */
        }
      `}</style>

          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            loop={true}
            className="portfolio-swiper pb-12"
          >
            {projects.map((slide, index) => (
              <SwiperSlide key={index}>
                {/* Fixed height container for uniformity across slides */}
                <div className="bg-red-50 px-4 sm:px-6 md:px-12 py-8 sm:py-10 h-auto lg:h-155 flex flex-col justify-center">
                  {slide.heading && (
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-bold  mb-6 sm:mb-8">
                      {slide.heading}
                    </h2>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                    <div className="flex flex-col justify-center">
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
                        {slide.title}
                      </h3>

                      <p className="text-black leading-6 sm:leading-7 mb-4 text-sm sm:text-base line-clamp-3">
                        {slide.description}
                      </p>

                      <ul className="space-y-2 mb-4 text-sm sm:text-base">
                        {slide.features.map((feature, i) => (
                          <li key={i} className="flex items-center">
                            <span className="mr-2 text-[#184A8B] font-bold">
                              ›
                            </span>{" "}
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-4 sm:gap-6 mb-6">
                        {slide.technologies.map((tech, i) => (
                          <div key={i} className="text-center">
                            <Image
                              src={tech.icon}
                              alt={tech.name}
                              width={32}
                              height={32}
                              className="w-7 h-7 sm:w-8 sm:h-8 mx-auto object-contain"
                            />
                            <p className="text-xs sm:text-sm mt-1">
                              {tech.name}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <Link
                          href="/portfolio"
                          className="group inline-flex sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 py-3 font-semibold justify-center items-center gap-3 transition"
                        >
                          View Case Study
                          <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </Link>
                      </div>
                    </div>
                    <div className="flex justify-center items-center">
                      <div className="">
                        {slide.image && (
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            width={800}
                            height={600}
                            sizes="100vw"
                            className="w-full h-full object-contain"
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
        <section>
          <div className="bg-red-50  p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mt-15">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black leading-tight">
                More Than Menu Images and Scrolling. See Our Restaurant App Projects.
              </h2>
              <p className="text-black text-sm md:text-base leading-relaxed">
                Every restaurant platform has its own way of serving customers. Get a closer
                look at our portfolio to see the different menu navigation, discovery,
                checkout, and payment experiences we’ve developed.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold text-sm py-3.5 px-6 transition-colors shrink-0"
            >
              <span>See Our Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="text-center max-w-5xl mx-auto space-y-4 mt-15 mb-10">
            <h2 className="text-4xl sm:text-3xl md:text-3xl font-extrabold text-black px-5">
              The Tech Stack Behind Modern Restaurant Apps
            </h2>
            <p className="text-black text-sm md:text-base leading-relaxed px-5">
              You don’t have to worry about the technology. We choose the development
              frameworks, APIs, cloud-based services, and modern databases that keep your
              restaurant platform running smoothly.
            </p>
          </div>
        </section>
        <section >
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
                      : "text-gray-500 hover:text-red-400"
                      }`}
                  >
                    {tab.category}
                    <span
                      className={`absolute left-0 -bottom-px h-0.5 bg-red-700 transition-all duration-300 ${activetechnologies === index ? "w-full" : "w-0"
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
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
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
            <div className="mt-12 md:mt-20 bg-red-50  px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <Image
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight faq">
                Read More About Our Food Delivery Apps for Restaurants
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7 faq">
                Check out our latest updates and portfolio, or meet our dedicated developers
                and hear about their experience building apps and software solutions for
                restaurants and many other niches.
              </p>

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
          <div className="text-center max-w-1xl mx-auto space-y-5 mt-20 mb-10 px-5">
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
        <section className="mt-20">
          <div className="flex flex-wrap justify-center gap-7 mb-10">
            {stats.map((item, index) => (
              <div
                key={index}
                className="relative w-full sm:w-70 lg:w-35 rounded-2xl border border-[#E7E7E7] bg-white px-6 pt-10 pb-6"
              >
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
          <div className="text-center max-w-1xl mx-auto space-y-5 mt-10 mb-10 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-black ">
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
                <img
                  src={item.bgImage}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/50 transition"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white shadow-lg flex items-center justify-center">
                    <img
                      src={item.icon}
                      alt={`${item.title} industry icon`}
                      loading="lazy"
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
          <div className="text-center max-w-1xl mx-auto space-y-5 mt-13 mb-10 px-5">
            <h2 className="text-2xl sm:text-3xl md:text-2xl font-extrabold text-black">
              Why Should You Choose Us?
            </h2>
            <p>
              Building a restaurant app involves many decisions about functionality,
              features, and proper implementation. DevApp Grid helps you plan the
              application carefully, considers every detail of the process, and handles all
              the technical work for you.
            </p>
          </div>
        </section>
        <section className="max-w-7xl mx-auto px-3 sm:px-5 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 sm:gap-6">
            {whyCards.map((service, index) => (
              <div
                key={index}
                className="border border-gray-200 p-6 sm:p-8 transition-all duration-300 hover:border-red-600 hover:shadow-lg"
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
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-6 leading-snug">
              Don’t Just Take Our Word for It
            </h2>
            <p>
              Every restaurant application has a company behind it that trusted its
              development team with a crucial part of the project. We are very proud of the
              apps we have developed for food businesses and the connections we made along
              the way. But instead of saying how great we are, we would like to let our
              clients tell you.
            </p>
          </div>
        </section>
        <section className="w-full max-w-6xl mx-auto px-4 py-12">
          {/* Outer Card Wrapper with Fixed Border & Accent */}
          <div className="relative bg-white border border-red-300 p-8 md:p-10  shadow-sm hover:border-red-600 transition-all duration-300">
            {/* Left Blue Accent Line (Static) */}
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
                    {/* Top User Info & Rating Section */}
                    <div className="flex items-center gap-4 mb-6">
                      {/* Avatar Circle */}
                      <div className="w-16 h-16  border border-gray-200 p-1 flex items-center justify-center bg-gray-50 shrink-0">
                        <img
                          src={item.image}
                          alt={`${item.name} – client review`}
                          loading="lazy"
                          className="w-full h-full object-contain "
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

                    {/* Review Text */}
                    <p className="text-black text-base md:text-lg leading-relaxed mb-8 max-w-4xl font-normal">
                      {item.review}
                    </p>

                    {/* Google Verified Branding */}
                    <div className="space-y-1 pb-2 md:pb-0">
                      <span className="text-xs text-gray-500 font-medium block">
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
                className="custom-prev bg-red-700 hover:bg-red-600 text-white p-3  transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Previous Slide"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                className="custom-next bg-red-700 hover:bg-red-600 text-white p-3  transition-colors duration-200 focus:outline-none cursor-pointer"
                aria-label="Next Slide"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
        <section>
          {/* Heading */}
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-4 mt-2">
              Frequently Asked Questions
            </h2>

            <p className="mt-8 mb-10 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 text-center px-5">
              Restaurant owners often ask us similar questions about custom food
              ordering and delivery apps. Here are answers to the most common ones.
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