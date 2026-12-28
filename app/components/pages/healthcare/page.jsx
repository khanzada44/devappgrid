"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Star,
  Paperclip,
} from "lucide-react";
import { ArrowRight, ArrowLeft, Mail, Phone } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { submitContactForm } from "@/services/send-call-request";

import {
  healthcareFeatures,
  slides,
  caseStudies,
  technologies,
  services,
  faqsData,
} from "../healthcare/data";
import {
  partners,
  stats,
  industries,
  testimonials,
} from "../../../../utils/data";
import ContactForm from "../../contactForm/ContactForm";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRouter } from "next/navigation";

// Images ../healthcare/data se aati hain, text yahan hai
const imageAt = (list, i) => list[i % list.length]?.image;

const appFeatures = [
  {
    title: "A Solution Tailored to Your Business Niche",
    description:
      "Medical apps should be much more than cool-looking apps. They must handle sensitive information safely, include the features doctors need, and let patients and medical specialists interact within the app. Our healthcare app services take into account your business model, target users, and other factors.",
  },
  {
    title: "Healthcare App Development Based on Your Specialty",
    description:
      "Each healthcare company operates in its own way. That is why we study your medical specialty, workflow, target users, and other aspects of your business before starting development. This helps the application meet your requirements.",
  },
  {
    title: "Care When People Need It",
    description:
      "We bring care closer to where people are and make it easy to reach from a phone. A person can review health details, monitor a condition, talk with a care worker, and get help when it counts, with no fuss along the way.",
  },
  {
    title: "Easy to Use, Works Well Every Time",
    description:
      "A health app should feel simple, even when what runs it is not. We build clear screens with quick responses and use development practices that keep things running smoothly on the devices we support.",
  },
  {
    title: "Secure Payments & Sensitive Information",
    description:
      "Privacy is key when it comes to health technology. We protect patients’ private data and secure payment processes with data encryption, authentication, and access control, so that only authorized individuals can reach sensitive information.",
  },
  {
    title: "Healthcare Branding & Business Growth",
    description:
      "Your healthcare technology can be more than an efficient solution. It can also build your reputation in the healthcare market. We offer branded solutions for healthcare professionals, pharmaceutical companies, medical corporations, and other organizations in the industry to strengthen their reputation and digital engagement.",
  },
];

const solutionSlides = [
  {
    title: "Doctor’s Compliance",
    description:
      "Our custom mobility consultation helps improve doctors’ productivity in all respects. Our healthcare app integration helps the doctors at your clinic provide better, more personalized care to your patients.",
    points: [
      "Mobile app that enhances patient engagement",
      "More precise monitoring of the treatment process",
      "Improved data security",
      "Efficient disease management",
    ],
  },
  {
    title: "Improved Patient Participation",
    description:
      "eHealth application development in Los Angeles is driving innovation in how patients participate by making mobile care management easier. Better communication between patient and physician supports more accurate diagnosis. A practical app lets patients monitor their condition and get guidance from an expert whenever needed.",
    points: [
      "Patient participation whenever and wherever needed",
      "Simplified activity monitoring",
      "Easier prescription analysis",
      "Patient monitoring systems",
    ],
  },
  {
    title: "Simplified Healthcare Administration",
    description:
      "We create healthcare apps that simplify routine administrative tasks like managing prescriptions. Pharmaceutical firms, drug suppliers, and healthcare organizations benefit from software tools that make it easier to maintain organizational information and handle important operations.",
    points: [
      "Customized prescription features that make prescription information easy to access and manage according to each user’s needs",
      "A healthcare information management system that lets you manage all of your medical records from one place",
    ],
  },
  {
    title: "Improved Hospital Administration",
    description:
      "Use healthcare apps tailored to your hospital’s day-to-day operations to streamline clinical and administrative tasks. From keeping patient data to managing the medical team, our solutions reduce repetitive tasks, support coordination between departments, and give staff access to critical information.",
    points: [
      "Electronic Medical Records: Store patient records safely in an electronic format that authorized staff can easily access, view, edit, and manage.",
      "Electronic Health Information: Keep all patient data in one location so authorized medical personnel can access it whenever they need to.",
      "Clinical Decision Support: Give medical teams useful tools and relevant digital data so they can evaluate cases and make informed clinical decisions.",
      "Healthcare Communication Systems: Keep physicians, nurses, hospital departments, and patients in touch with platforms for information sharing and care coordination.",
      "Medical Imaging & Data: Make it simpler to store, arrange, and retrieve medical images and associated patient data while keeping them accessible to authorized teams.",
    ],
  },
].map((item, i) => ({ ...item, id: i + 1, image: imageAt(slides, i) }));

const whyCards = [
  {
    title: "Data Protection",
    description:
      "We build every app with data protection at its foundation. This helps guard against growing malware and cybercrime threats while keeping pace with new healthcare technology.",
  },
  {
    title: "Agile Development",
    description:
      "DevApp Grid has a strong focus on client relationships and efficient delivery. We also supply documentation for ongoing training and support.",
  },
  {
    title: "Clear Communication",
    description:
      "We keep clients informed at every single stage. Our approach is scalable, flexible, and cost-friendly, and we stay connected to your needs every step of the way.",
  },
  {
    title: "Dedicated Development Teams",
    description:
      "Our skilled professionals bring experience to every project and make sure every client enjoys a reliable journey from start to finish.",
  },
  {
    title: "Timely Delivery",
    description:
      "We take deadlines very seriously and work to finish each project within the agreed time frame. Our team keeps the development process organized so you know what to expect and can move forward with confidence.",
  },
  {
    title: "Quality All the Way",
    description:
      "Our team cares about every aspect of development, from the initial planning to the final product. We make sure your solution meets your requirements and is ready for its target audience.",
  },
  {
    title: "Development Within Your Budget",
    description:
      "We build solutions that fit your business needs and budget so you get the right value for your investment. We keep development costs reasonable without compromising the quality and functionality your project deserves.",
  },
  {
    title: "Ongoing Technical Support",
    description:
      "Our team is here to help with any technical questions or issues that may arise. We also provide reliable support to keep your application running smoothly and help your business avoid unnecessary disruptions.",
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

export default function HealthcarePage() {
  const [activetechnologies, setActivetechnologies] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [open, setOpen] = useState(-1);
  const [activeStepIndex, setActiveStepIndex] = useState(0);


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

  const fileInputRef = useRef(null);
  const router = useRouter();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, file: e.target.files[0] }));
    }
  };
  const handleChange = (e) => {
    const { name } = e.target;
    const value = name === "phone" ? sanitizePhone(e.target.value) : e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Jaise hi user type karna shuru kare, us field ka error hata dein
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

  useEffect(() => {
    if (statusMessage.text) {
      const timer = setTimeout(() => {
        setStatusMessage({ type: "", text: "" });
      }, 5000);

      return () => clearTimeout(timer); // Cleanup timer on unmount or state change
    }
  }, [statusMessage.text]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
      <div className="w-full max-w-7xl mx-auto">
        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-lg text-black">Los Angeles’ Top-Notch</p>
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-snug bg-linear-to-r from-red-500 via-red-800 to-red-900 bg-clip-text text-transparent">
                  Healthcare App
                  <br className="hidden sm:block" />
                  Development Company in Los Angeles
                </h1>
                <h2 className="mt-8 text-2xl font-bold leading-snug">
                  Digital Technologies Tailored to Modern Healthcare
                </h2>

                <p className="mt-6 text-black leading-8 text-lg">
                  Healthcare is shifting toward patient-centered, mobile, and network-based
                  care. We help you turn this shift into valuable digital technologies that make
                  treatment easier and improve the healthcare experience. Our healthcare
                  application development services cover clinical workflows, telehealth
                  applications, patient-facing apps, and other connected health technologies. We
                  tailor every solution to your needs using healthcare knowledge, user-friendly
                  UX, and state-of-the-art technology.
                </p>

                <ul className="mt-8 space-y-5 text-lg">
                  <li className="flex items-center gap-1 mb-2">
                    <ChevronRight size={17} />
                    Free 45-Minute Consultation
                  </li>
                  <li className="flex items-center gap-1 mb-2">
                    <ChevronRight size={17} />Confidential From the Get-Go
                  </li>
                  <li className="flex items-center gap-1 mb-2">
                    <ChevronRight size={17} />
                    Comprehensive Feature Plan
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row gap-4 mt-10">
                  {/* Request a Quote Link */}
                  <Link
                    href="/contact-us"
                    className="group w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-semibold flex justify-center items-center gap-3 transition cursor-pointer"
                  >
                    Request a Quote
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  {/* See Our Work Link */}
                  <Link
                    href="/portfolio"
                    className="group w-full sm:w-auto border border-red-300 hover:border-red-600 px-8 py-4 font-semibold flex justify-center items-center gap-3 transition cursor-pointer text-black"
                  >
                    See Our Work
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
              {/* Right Form */}
              <div>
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
                      <label htmlFor="hc-name" className="sr-only">Name</label>
                      <input
                        id="hc-name"
                        autoComplete="name"
                        type="text"
                        name="name"
                        placeholder="Name*"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={loading}
                        className={`w-full bg-transparent border-b-2 ${errors.name ? "border-red-500" : "border-gray-300"} focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                      />
                      {errors.name && (
                        <span className="text-xs text-red-600 mt-1 block">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="hc-email" className="sr-only">Email</label>
                      <input
                        id="hc-email"
                        autoComplete="email"
                        type="email"
                        name="email"
                        placeholder="Email*"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={loading}
                        className={`w-full bg-transparent border-b-2 ${errors.email ? "border-red-500" : "border-gray-300"} focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                      />
                      {errors.email && (
                        <span className="text-xs text-red-600 mt-1 block">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="hc-phone" className="sr-only">Phone</label>
                      <input
                        id="hc-phone"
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
                        className={`w-full bg-transparent border-b-2 ${errors.phone ? "border-red-500" : "border-gray-300"} focus:border-red-600 outline-none py-2 text-sm sm:text-base text-black placeholder-gray-400 transition-colors disabled:opacity-50`}
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-600 mt-1 block">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="hc-message" className="sr-only">Project details</label>
                      <textarea
                        id="hc-message"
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
                    <div className="flex flex-col sm:flex-row sm:items-center  gap-3 text-xs md:text-sm text-black pt-1">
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
          </div>
        </section>
        <section className="py-10 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            {/* Top Heading */}
            <h2 className="md:text-5xl text-center leading-tight text-3xl font-bold text-[29px] ">
              Healthcare Mobile App Development Company for Contemporary Healthcare
              Solutions

            </h2>

            {/* Top Content */}
            <div className="mt-8 space-y-6 text-center md:text-lg leading-8 ">
              <p className="m-0 text-[20px] font-normal  text-black">
                With a mobile solution designed with its users in mind, healthcare can become
                more responsive, connected, and accessible. We create healthcare applications
                that facilitate communication between patients, doctors, and care teams and
                give them access to medical data, resulting in better-coordinated treatment.
              </p>
              <p className="m-0">
                From strategy and UI/UX design to development, integration, testing,
                deployment, and continuing support, our healthcare app development services
                encompass the whole product lifecycle. We create specialized solutions, such
                as appointment scheduling, telemedicine, remote patient monitoring, EHR
                platforms, and patient engagement apps, for hospitals, clinics, medical
                practices, and medtech firms.

              </p>
              <p className="m-0">
                We design our healthcare products to be secure and compatible. We can
                integrate applications with your existing healthcare ecosystem while taking
                into account HIPAA, GDPR, and other privacy and security standards. The result
                is more than just a smartphone app. Our main objectives are stronger patient
                engagement, better access to information, operational effectiveness, and
                intelligent healthcare delivery.
              </p>
            </div>
            <div className="mt-12">
              <Image
                src="/images/industry/health-care/healthcare-full-photo.webp"
                alt="Healthcare Mobile App Development"
                width={1200}
                height={800}
                className="w-full object-cover shadow-md"
              />
            </div>
            <h2 className="mt-14 text-2xl md:text-2xl font-bold text-center leading-tight">
              Cloud Healthcare App Development Services for Connected, Future-Ready Care
            </h2>
            <div className="mt-8 space-y-6 text-center text-black text-base md:text-lg leading-8">
              <p className="m-0 text-black ">
                Healthcare teams need instant access to information without being tied to a
                specific location or infrastructure. Our cloud healthcare app development
                services help bring patient data, clinical workflows, and care teams into a connected
                digital environment making information easier to access, share, and manage.
              </p>

              <p className="m-0 text-black ">
                We build custom cloud-powered solutions for EHR, EMR, telemedicine,
                remote patient monitoring, and healthcare data management, tailored to the way
                your organization operates. Cloud architecture allows your application to support
                growing data volumes, expanding teams,
                and evolving healthcare services without requiring constant infrastructure changes.
              </p>
              <p className="m-0 text-black ">
                From centralized information and cross-team collaboration to secure data
                management and system interoperability, we engineer healthcare applications that help organizations
                work smarter while creating a more connected experience for patients and providers.
              </p>
            </div>
          </div>
        </section>
        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                  Key Features of Our Healthcare App Development Solutions
                </h2>

                <ul className="mt-8 space-y-6">
                  {appFeatures.map((item, index) => (
                    <li key={index} className="flex gap-1 mb-1">
                      <span className="text-[#184A8B] font-bold">
                        <ChevronRight size={14} className="mt-1 shrink-0" />
                      </span>

                      <p className="text-black leading-normal">
                        <strong>{item.title}: </strong>
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Image
                  src="/images/industry/health-care/apply-change-healthcare.webp"
                  alt="Features of healthcare app development solutions"
                  width={1200}
                  height={800}
                  className="w-full object-cover shadow-md"
                />
              </div>
            </div>
            <div className="mt-12 md:mt-20 bg-red-50 px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <Image
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                Looking to Hire a Healthcare App Development Team?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7">
                Partner with us to hire experienced healthcare app developers to
                build secure, scalable and user-friendly mobile solutions
                tailored to your healthcare business needs.
              </p>

              {/* Contact Box */}
              <div className="flex justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
                </div>
              </div>

              <Link
                href="/contact-us"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3 transition cursor-pointer"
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
        <section className="py-10">
          <h2 className="text-center leading-tight text-2xl font-bold text-[30px] mb-2.5 px-5">
            Our Healthcare Application Development Solutions
          </h2>
          <p className="text-[20px] text-center px-5">
            The healthcare industry needs solutions that improve the experience for
            everyone involved in it. We offer digital health solutions that help providers
            connect their processes, make information easier to access, and deliver
            patient services more efficiently. Our aim is to help healthcare organizations
            use mobility and automation to make their everyday operations more organized,
            responsive, and patient-centric.
          </p>
        </section>
        <section className="py-10">
          <div className="mx-auto max-w-7xl">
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
              className="portfolio-slider pb-12"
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
              {solutionSlides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 mb-10 px-5">
                    {/* Image */}
                    <div className="w-full lg:w-1/2">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-64 sm:h-80 md:h-96 lg:h-125 object-cover"
                      />
                    </div>

                    {/* Content */}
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
                            <ChevronRight size={22} className="shrink-0" />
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
        <section>
          <div className="max-w-4xl mx-auto px-4 py-10">
            <h2 className="text-center leading-tight font-bold text-[30px] mb-2.5">
              Advantages of Using Healthcare App-Based Solutions
            </h2>
            <p className="text-center text-black text-base max-w-3xl mx-auto mb-8">
              Healthcare applications are revolutionizing the ways in which physicians and
              patients interact, communicate, and oversee treatment. By combining essential
              healthcare functions, patient data, and electronic communication in a single
              connected environment, mobile technology can help providers offer quicker,
              more efficient, and more patient-centered treatment.
            </p>

            <div className="flex flex-col lg:flex-row gap-6 text-black">
              <div className="flex-1 space-y-4">
                <p className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-1 shrink-0 " />
                  <span>
                    <strong>Timely Diagnosis & Treatment:</strong>{" "}
                    Give medical practitioners access to vital patient information, making it
                    easier to reach decisions and start treatment as soon as possible.
                  </span>
                </p>

                <p className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-1 shrink-0" />
                  <span>
                    <strong>Improved Physician-Patient Communication:</strong>{" "}
                    Establish easy-to-use digital touchpoints between patients and healthcare
                    professionals to facilitate communication and encourage patient participation
                    throughout the course of therapy.
                  </span>
                </p>
              </div>

              <div className="flex-1 space-y-4">
                <p className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-1 shrink-0" />
                  <span>
                    <strong>Real-Time Support for Care Teams:</strong>{" "}
                    Reduce communication gaps, minimize preventable errors, and optimize hospital
                    procedures by enabling healthcare personnel to access and exchange vital
                    information when it counts most.
                  </span>
                </p>

                <p className="flex items-start gap-2">
                  <ChevronRight size={14} className="mt-1 shrink-0" />
                  <span>
                    <strong>Continuous Health Monitoring:</strong>{" "}
                    Keep care connected outside of the hospital with systems that provide
                    continuous patient monitoring. Real-time health information helps healthcare
                    professionals respond more proactively and identify significant changes
                    sooner.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="flex flex-col-reverse lg:flex-row gap-10 mt-10 px-6">
            {/* Left Content */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 lg:mb-6">Core Benefits of Healthcare Mobility Solutions</h2>
              <p className="text-black leading-7 mb-8">
                Healthcare mobility solutions bring patients, healthcare providers, and
                critical medical data closer together. Through digital technology, current
                data, and automated procedures, healthcare organizations can operate more
                effectively while giving patients the chance to stay in touch with their
                practitioners.
              </p>

              <div className="space-y-4">
                <p className="flex items-start gap-2 text-black">
                  <ChevronRight size={18} className="mt-1 shrink-0" />
                  <span>
                    <strong>Decreased Healthcare Costs:</strong>{" "}
                    Automating processes and streamlining workflows can help cut administrative
                    costs, save time, and enable providers to manage their resources effectively.
                  </span>
                </p>

                <p className="flex items-start gap-2 text-black">
                  <ChevronRight size={18} className="mt-1 shrink-0 " />
                  <span>
                    <strong>Improved Health Condition Monitoring:</strong>{" "}
                    With quick access to patient information, healthcare professionals can better
                    monitor patients’ conditions, identify changes early, and make better-informed
                    treatment decisions.
                  </span>
                </p>

                <p className="flex items-start gap-2 text-black">
                  <ChevronRight size={18} className="mt-1 shrink-0" />
                  <span>
                    <strong>More Connected Patient Care:</strong>{" "}
                    Mobile healthcare apps make it easier for patients to interact with their
                    providers, access health information, and get the support they need throughout
                    their treatment journey.
                  </span>
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <img
                src="/images/healthcare-right.jpg"
                alt="Benefits of healthcare mobility solutions"
                loading="lazy"
                className="w-full max-w-md lg:max-w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {/* CTA Box */}
            <div className="mt-12 md:mt-20 bg-red-50 px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                loading="lazy"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                Are You Ready to Develop Your Healthcare App?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7">
                Create innovative, feature-rich, and compliant mobile applications by
                collaborating with a seasoned healthcare app development company in Los
                Angeles.
              </p>

              {/* Contact Box */}
              <div className="flex items-center justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
                </div>
              </div>

              <Link
                href="/lets-talk"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3  transition cursor-pointer"
              >
                Let&apos;s Talk
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
        <section className="py-10 bg-white ">
          <div className="max-w-7xl mx-auto px-4">
            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-bold text-center">
              Characteristics of Healthcare App Development
            </h2>

            <p className="mt-6 max-w-4xl mx-auto text-center text-black text-base md:text-lg leading-8">
              We develop only high-quality applications that not only help deliver every
              healthcare solution but also serve as a gateway to new medical opportunities.
            </p>

            {/* Cards */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {healthcareFeatures.map((feature) => (
                <div
                  key={feature.id}
                  className="border border-gray-200 rounded-md bg-white hover:shadow-lg transition-all duration-300 p-8 flex flex-col items-center justify-center text-center min-h-42.5"
                >
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-14 h-14 object-contain"
                  />

                  <h3 className="mt-5 text-base md:text-lg font-semibold text-black">
                    {feature.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {/* CTA Box */}
            <div className="mt-12 md:mt-20 bg-red-50 rounded-xl px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12 text-center">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                loading="lazy"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                Ready to Transform Your Healthcare Vision into a Mobile App?
              </h2>

              <p className="mt-4 text-sm sm:text-base text-black max-w-3xl mx-auto leading-7">
                Send your requirements to:
              </p>

              {/* Contact Box */}
              <div className="flex justify-center">
                <div className="w-[80%] mt-8 border border-red-500 bg-red-50 p-5 flex flex-col lg:flex-row justify-center items-center gap-5">
                  <ContactLinks />
                </div>
              </div>

              <Link
                href="/lets-talk"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3  transition cursor-pointer"
              >
                Let&apos;s Talk
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <Image
                  src="/images/industry/health-care/our-developers.webp"
                  alt="DevApp Grid healthcare app developers"
                  width={1200}
                  height={800}
                  className="w-full object-cover shadow-md"
                />
              </div>
              <div>
                <h2 className="text-3xl lg:text-[32px] font-bold text-[#111827] leading-tight">
                  Healthcare App Developers Who Strive to Create the Smoothest Process
                </h2>

                <p className="mt-8 text-[17px] leading-6 text-black">
                  Our healthcare mobile app developers work day and night to make a positive
                  change in healthcare by improving communication and access to information.
                  Security and easy navigation are always our first priorities, and our proven
                  development methodology helps our clients succeed and compete.
                </p>

                <p className="mt-8 text-[17px] leading-6 text-black">
                  Our engineering experts also take care of the interface, debugging, and
                  functionality of our applications. In addition, our developers incorporate
                  artificial intelligence and other modern technologies into our apps to bring
                  innovation to healthcare.
                </p>

                <p className="mt-8 text-[17px] leading-6 text-black">
                  We believe that no one should be left alone in the process of treatment.
                  That’s why we create applications that connect patients with their doctors
                  24/7.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="max-w-6xl mx-auto px-5 text-center mt-5 mb-10">
            <h2 className="text-3xl md:text-3xl lg:text-[30px] font-bold leading-tight text-[#111827]">
              How Much Would It Cost to Build a Healthcare App Comparable to Other
              Successful Apps in the Industry?
            </h2>

            <p className="mt-8 max-w-5xl mx-auto text-black text-base md:text-lg leading-6">
              High-quality healthcare is one of the most costly necessities in the world
              today. As a result, more people are using digital health solutions. As a
              mobile app development firm in the USA, we help create trustworthy digital
              health platforms where patients can communicate with their physicians and
              receive guidance at any time and from any location.
            </p>

            <p className="mt-8 max-w-5xl mx-auto text-black text-base md:text-lg leading-6">
              To truly assist patients, the app must provide everything they could require.
              This includes telehealth capabilities, remote patient monitoring, prescription
              tracking, virtual doctor visits, health check-up tools, and more.
            </p>

            <p className="mt-8 max-w-5xl mx-auto text-black text-base md:text-lg leading-6">
              Ultimately, the cost of building a healthcare app for iOS
              and Android depends on which services you opt for.
              The final price also hinges on the specific features
              and capabilities you want included.
            </p>
            <Link
              href="/contact-us"
              className="group mt-8 bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-semibold inline-flex items-center gap-3 transition cursor-pointer"
            >
              Get a Quotation
              <ArrowRight
                size={18}
                className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
        <section>
          <div>
            <Image
              src="/images/industry/health-care/healthcare-app-built.webp"
              alt="Healthcare apps built by DevApp Grid"
              width={1200}
              height={800}
              className="w-full object-cover shadow-md"
            />
            <div className="mt-15">
              <h2 className="mt-5 flex justify-center font-bold text-3xl">
                Endeavors That Make Us Proud
              </h2>
              <p className="text-center text-black text-lg max-w-1xl mx-auto p-4">
                DevApp Grid has earned great feedback for building mobile apps
                that are unique and user-centric. Here are some of the projects
                we are most proud of.
              </p>
            </div>

          </div>
        </section>

        <section className="py-10">
          <style>{`
            .case-study-swiper .swiper-pagination-bullet {
              background-color: #cbd5e1 !important;
              opacity: 1 !important;
            }
            .case-study-swiper .swiper-pagination-bullet-active {
              background-color: #dc2626 !important; /* Red Color */
            }
          `}</style>

          <div className="mx-auto max-w-7xl flex justify-center">
            <Swiper
              className="case-study-swiper pb-12"
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
            >
              {caseStudies.map((item, index) => (
                <SwiperSlide key={index} className="h-auto!">
                  <div
                    className="bg-red-50 h-full px-6 py-10 flex items-center"

                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 w-full">
                      {/* Left */}
                      <div>
                        <h3 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4 sm:mb-6">
                          {item.title}
                        </h3>

                        <p className="text-black leading-6 sm:leading-8 mb-6 sm:mb-8 text-sm sm:text-base">
                          {item.description}
                        </p>

                        <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 text-sm sm:text-base">
                          {item.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 m-0">
                              <ChevronRight size={18} />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-6 sm:gap-8 mb-6 sm:mb-8">
                          {item.technologies.map((tech, i) => (
                            <div key={i} className="text-center">
                              <img
                                src={tech.image}
                                alt={tech.name}
                                className="w-7 h-7 sm:w-8 sm:h-8 mx-auto object-contain"
                              />
                              <p className="text-xs sm:text-sm mt-2">
                                {tech.name}
                              </p>
                            </div>
                          ))}
                        </div>

                        <Link
                          href="/portfolio"
                          className="group mt-8 bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-semibold inline-flex items-center gap-3 transition cursor-pointer"
                        >
                          {item.buttonText}
                          <ArrowRight
                            size={18}
                            className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                          />
                        </Link>
                      </div>

                      {/* Right */}
                      <div className="flex justify-center">
                        <img
                          src={item.image}
                          alt={item.title}
                          className=" object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
        <section className="">
          <div className="max-w-7xl mx-auto ">
            <div className="bg-red-50  px-8 md:px-16 py-10 md:py-14">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Left Content */}
                <div className="max-w-2xl">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#111] leading-tight">
                    See How We Turn Your Idea Into
                    <br />
                    an Innovative Product
                  </h2>

                  <p className="mt-6 text-lg text-black leading-5">
                    We are one of the best
                    app development companies in the USA.
                  </p>
                </div>

                {/* Button */}
                <div className="shrink-0">
                  <Link
                    href="/portfolio"
                    className="group mt-8 bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-semibold inline-flex items-center gap-3 transition cursor-pointer"
                  >
                    See Our Work
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="mt-4">
            <h2 className="flex justify-center font-bold text-3xl mt-10">
              Technology Stack
            </h2>
            <p className="mt-8 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 items-center text-center px-5">
              We use modern, proven technologies that help improve how healthcare
              is delivered. Here is a look at the technology stack we work with:
            </p>
          </div>
        </section>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 ">
            {/* Tabs */}
            <div className="flex justify-center mb-10 ">
              <div className="flex flex-wrap gap-8 border-b border-red-300">
                {technologies.map((tab, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-pressed={activeTab === index}
                    onClick={() => setActiveTab(index)}
                    className={`relative py-4 text-lg transition-all duration-200 cursor-pointer ${activeTab === index
                      ? "text-red-600 font-semibold"
                      : "text-black hover:text-black"
                      }`}
                  >
                    {tab.category}

                    {/* Active underline */}
                    <span
                      className={`absolute left-0 -bottom-px h-0.5 bg-red-600 transition-all duration-300 ${activeTab === index ? "w-full" : "w-0"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            {/* Content — har tab ka content HTML mein (Google parh sake), sirf active nazar aata hai */}
            {technologies.map((tab, tabIndex) => (
              <div
                key={tabIndex}
                className={activeTab === tabIndex ? "flex flex-wrap justify-center gap-1 sm:gap-4" : "hidden"}
              >
                {tab.items.map((item, index) => (
                  <div
                    key={index}
                    className="w-[49%] sm:w-[31%] md:w-[23%] lg:w-37.5 bg-white rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-xl transition-all duration-300"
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
        <section className="bg-red-50 py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-red-50 rounded-xl text-center px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-12">
              <img
                src="/images/letdiscuss-icon.png.webp"
                alt="Talk to the DevApp Grid team"
                loading="lazy"
                className="w-14 h-14 sm:w-16 sm:h-16 mx-auto"
              />

              <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-bold leading-tight max-w-4xl mx-auto">
                We Are a Team of Talented, Experienced, and Certified Designers
                and Developers.
              </h2>

              <p className="mt-4 text-sm sm:text-base md:text-lg text-black max-w-2xl mx-auto leading-7">
                Let us Build Something Extraordinary.
              </p>

              <Link
                href="/contact-us"
                className="group mt-8 w-full sm:w-auto bg-red-700 hover:bg-red-600 text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold inline-flex justify-center items-center gap-3 transition cursor-pointer"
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
          <div className="mb-15 mt-15">
            <h2 className="flex justify-center font-bold text-3xl px-5">
              Offshore Web, Mobile & Software Development Company
            </h2>
          </div>
          <section>
            <div className="flex flex-wrap justify-center gap-7 mb-10">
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
        </section>
        <section>
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-10">
              Industries We Serve
            </h2>
            <p className="mt-8 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 px-5">
              As a medical app development company, we have reached major
              milestones serving leading industries like:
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
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-10 mt-17">
              Why DevApp Grid?
            </h2>
            <p className="mt-8 mb-10 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 text-center px-5">
              We are a seasoned healthcare app development company that will help you
              develop the next generation of digital health services.
            </p>
          </div>
          <section className="max-w-7xl mx-auto px-3 sm:px-5 py-10 sm:py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 sm:gap-6">
              {whyCards.map((service, index) => (
                <div
                  key={index}
                  className="border border-red-200 p-6 sm:p-8 transition-all duration-300 hover:border-red-600 hover:shadow-lg"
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
        </section>
        <section>
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-10 mt-5">
              Client Testimonials
            </h2>
            <p className="mt-8 mb-10 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 text-center px-5">
              Our clients value the hard work of our certified healthcare app
              developers, and our commitment to their success is why they keep
              working with us.
            </p>
          </div>
        </section>
        <section className="w-full max-w-6xl mx-auto px-4 py-12">
          {/* Outer Card Wrapper with Fixed Border & Accent */}
          <div className="relative bg-white border border-red-100 p-8 md:p-10  shadow-sm hover:border-red-500 transition-all duration-300">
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
                      <div className="w-16 h-16 rounded-full border border-gray-200 p-1 flex items-center justify-center bg-gray-50 shrink-0">
                        <img
                          src={item.image}
                          alt={`${item.name} – client review`}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-full"
                          onError={(e) => {
                            e.currentTarget.src =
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
                      <span className="text-xs text-black font-medium block">
                        verified
                      </span>
                      <img
                        src={item.verifiedImage}
                        alt="Verified Google review"
                        className="h-7 object-contain"
                        onError={(e) => {
                          e.currentTarget.src =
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
          {/* Heading */}
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-4 mt-2">
              Frequently Asked Questions
            </h2>

            <p className="mt-8 mb-10 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 text-center px-5">
              Here are answers to the questions our clients ask us most often
              about healthcare app development.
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
          <div>
            <h2 className="flex justify-center font-bold text-3xl mb-4 mt-2">
              Have Something in Mind? Let's Talk
            </h2>
            <p className="mt-8 mb-10 max-w-5xl mx-auto text-black text-base md:text-lg leading-6 text-center px-5">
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