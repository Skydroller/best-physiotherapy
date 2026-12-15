const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const whatsappMessage =
  "Hello B.E.S.T Physiotherapy, I want to book a physiotherapy appointment.";

export const site = {
  name: "B.E.S.T Physiotherapy & Rehabilitation Center",
  shortName: "B.E.S.T",
  legalName: "B.E.S.T Physio Private Limited",
  tagline: "Better Movement. Better Recovery. Better Life.",
  headline: "B.E.S.T Physiotherapy & Rehabilitation Center",
  subheadline:
    "Professional Physiotherapy, Rehabilitation & Home Visit Services in Raipur.",
  phone: "+91 9685829855",
  phoneHref: "tel:+919685829855",
  whatsapp: "919685829855",
  whatsappMessage,
  whatsappBase: "https://wa.me/919685829855",
  whatsappHref: `https://wa.me/919685829855?text=${encodeURIComponent(whatsappMessage)}`,
  email: "bhuneshwarpatel1998@gmail.com",
  emailHref: "mailto:bhuneshwarpatel1998@gmail.com",
  location: "Sector 3, Jagriti Nagar, Devendra Nagar, Raipur, Chhattisgarh",
  hours: "Monday to Sunday, 8:00 AM – 9:00 PM",
  hoursNote: "Subject to actual availability. Home-visit timings may vary.",
  logo: `${basePath}/logo.jpg`,
  founder: {
    name: "Dr. Bhuneshwar Patel",
    qualification: "Master of Physiotherapy (MPT)",
    role: "Founder & Physiotherapist",
    bio: "Dr. Bhuneshwar Patel leads physiotherapy and rehabilitation care at B.E.S.T, supporting patients with assessment-based treatment planning across clinic and home-visit services in Raipur.",
    photo: `${basePath}/dr-bhuneshwar-patel.jpg`,
  },
  mapsEmbed:
    "https://www.google.com/maps?q=B.E.S.T+Physiotherapy+and+rehabilitation+center+Sector+3+Jagriti+Nagar+Devendra+Nagar+Raipur&output=embed",
  googleMaps: "https://share.google/5igrDu1e1G9dMaoMC",
  googleReviews: "https://share.google/5igrDu1e1G9dMaoMC",
};

export { servicePages as physioServicePages } from "./services";

export const physioServices = [
  { label: "Stroke & Paralysis Rehabilitation", href: "/services/stroke-paralysis-rehabilitation" },
  { label: "Back Pain & Sciatica Treatment", href: "/services/back-pain-sciatica-treatment" },
  { label: "Neck Pain & Cervical Rehabilitation", href: "/services/neck-pain-cervical-rehabilitation" },
  { label: "Knee Pain & Arthritis Management", href: "/services/knee-pain-arthritis-management" },
  { label: "Parkinson's Rehabilitation", href: "/services/parkinsons-rehabilitation" },
  { label: "Cerebral Palsy Rehabilitation", href: "/services/cerebral-palsy-rehabilitation" },
  { label: "Paediatric Physiotherapy", href: "/services/pediatric-physiotherapy" },
  { label: "Total Knee Replacement (TKR) Rehabilitation", href: "/services/tkr-rehabilitation" },
  { label: "Hip Replacement Rehabilitation", href: "/services/hip-replacement-rehabilitation" },
  { label: "ACL & Sports Injury Rehabilitation", href: "/services/acl-sports-injury-rehabilitation" },
  { label: "Fracture Rehabilitation", href: "/services/fracture-rehabilitation" },
  { label: "Frozen Shoulder Treatment", href: "/services/frozen-shoulder-treatment" },
  { label: "Neurological Rehabilitation", href: "/services/neurological-rehabilitation" },
  { label: "Geriatric Physiotherapy", href: "/services/geriatric-physiotherapy" },
  { label: "Home Visit Physiotherapy", href: "/services/home-visit-physiotherapy" },
] as const;

export const featuredServices = [
  {
    label: "Stroke & Paralysis Rehabilitation",
    href: "/services/stroke-paralysis-rehabilitation",
    text: "Structured rehabilitation support for mobility, balance and daily function after stroke or paralysis.",
  },
  {
    label: "Back & Neck Pain",
    href: "/services/back-pain-sciatica-treatment",
    text: "Physiotherapy for back pain, sciatica and cervical discomfort that affect work and daily life.",
  },
  {
    label: "Knee & Joint Care",
    href: "/services/knee-pain-arthritis-management",
    text: "Support for arthritis, joint stiffness and movement difficulties in knees and surrounding joints.",
  },
  {
    label: "Neurological Rehabilitation",
    href: "/services/neurological-rehabilitation",
    text: "Care for neurological conditions affecting strength, coordination, walking and independence.",
  },
  {
    label: "Post TKR Rehabilitation",
    href: "/services/tkr-rehabilitation",
    text: "Guided recovery after total knee replacement to rebuild strength, flexibility and confidence.",
  },
  {
    label: "Home Visit Physiotherapy",
    href: "/home-physiotherapy/",
    text: "Professional physiotherapy at home for patients who find clinic visits difficult.",
  },
] as const;

export const homeVisitServices = [
  "Neurological Rehabilitation",
  "Post-Surgical Rehabilitation",
  "Elderly Physiotherapy",
  "Mobility and Movement Rehabilitation",
  "Orthopedic Physiotherapy",
] as const;

export const partnershipServices = [
  "Full-Time Physiotherapist Deployment",
  "OPD Physiotherapy Support",
  "IPD Physiotherapy Support",
  "Rehabilitation Department Staffing",
  "Physiotherapy Service Outsourcing",
] as const;

export const whyChoose = [
  {
    title: "Individual Attention",
    text: "Care approaches based on individual conditions and rehabilitation goals.",
  },
  {
    title: "Clinic & Home Visit Options",
    text: "Book clinic appointments or request home physiotherapy across Raipur service areas.",
  },
  {
    title: "Wide Treatment Range",
    text: "Support for neurological, orthopaedic, paediatric, post-surgical and geriatric needs.",
  },
  {
    title: "Patient-Centered Care",
    text: "Clear assessment, suitable treatment planning and consistent follow-up support.",
  },
  {
    title: "Easy Booking",
    text: "Enquire by phone, WhatsApp or online forms for faster appointment coordination.",
  },
  {
    title: "Trusted Local Care",
    text: "Physiotherapy and rehabilitation services focused on families and patients in Raipur.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "The home visit physiotherapy made recovery manageable when travelling to the clinic was difficult.",
    attribution: "Home-visit patient, Raipur",
  },
  {
    quote:
      "Clear guidance and consistent sessions helped improve mobility and confidence day by day.",
    attribution: "Rehabilitation patient, Raipur",
  },
  {
    quote:
      "Professional care, timely communication and practical exercises that fit our family routine.",
    attribution: "Family caregiver, Raipur",
  },
] as const;

export const images = {
  hero: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2400&q=80",
  about: `${basePath}/clinic/treatment-room.jpg`,
  homeVisit:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
  clinic: `${basePath}/clinic/treatment-room.jpg`,
  consultation: `${basePath}/clinic/consultation-desk.jpg`,
  equipment: `${basePath}/clinic/therapy-equipment.jpg`,
  founder: `${basePath}/dr-bhuneshwar-patel.jpg`,
  caretaker:
    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1600&q=80",
  network:
    "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80",
  hospital:
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80",
  contact: `${basePath}/clinic/consultation-desk.jpg`,
  service: `${basePath}/clinic/therapy-equipment.jpg`,
};

export const clinicPhotos = [
  {
    src: `${basePath}/clinic/treatment-room.jpg`,
    alt: "B.E.S.T Physiotherapy treatment room with therapy beds and curtains",
  },
  {
    src: `${basePath}/clinic/therapy-equipment.jpg`,
    alt: "Physiotherapy electrotherapy equipment at B.E.S.T clinic",
  },
  {
    src: `${basePath}/clinic/consultation-desk.jpg`,
    alt: "Consultation desk at B.E.S.T Physiotherapy clinic in Raipur",
  },
] as const;
