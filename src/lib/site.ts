const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const site = {
  name: "B.E.S.T Physiotherapy and Rehabilitation Center",
  shortName: "B.E.S.T",
  legalName: "B.E.S.T Physio Private Limited",
  tagline: "Better Movement. Better Recovery. Better Life.",
  phone: "+91 9685829855",
  phoneHref: "tel:+919685829855",
  whatsapp: "919685829855",
  whatsappHref: "https://wa.me/919685829855",
  email: "bhuneshwarpatel1998@gmail.com",
  emailHref: "mailto:bhuneshwarpatel1998@gmail.com",
  location: "Raipur, Chhattisgarh, India",
  logo: `${basePath}/logo.jpg`,
  founder: {
    name: "Dr. Bhuneshwar Patel",
    qualification: "Master of Physiotherapy (MPT)",
  },
  mapsEmbed:
    "https://www.google.com/maps?q=Raipur,+Chhattisgarh,+India&output=embed",
};

export { servicePages as physioServicePages } from "./services";

export const physioServices = [
  { label: "Stroke & Paralysis Rehabilitation", href: "/services/stroke-paralysis-rehabilitation" },
  { label: "Back Pain & Sciatica Treatment", href: "/services/back-pain-sciatica-treatment" },
  { label: "Neck Pain & Cervical Rehabilitation", href: "/services/neck-pain-cervical-rehabilitation" },
  { label: "Knee Pain & Arthritis Management", href: "/services/knee-pain-arthritis-management" },
  { label: "Parkinson's Rehabilitation", href: "/services/parkinsons-rehabilitation" },
  { label: "Cerebral Palsy Rehabilitation", href: "/services/cerebral-palsy-rehabilitation" },
  { label: "Pediatric Physiotherapy", href: "/services/pediatric-physiotherapy" },
  { label: "Total Knee Replacement (TKR) Rehabilitation", href: "/services/tkr-rehabilitation" },
  { label: "Hip Replacement Rehabilitation", href: "/services/hip-replacement-rehabilitation" },
  { label: "ACL & Sports Injury Rehabilitation", href: "/services/acl-sports-injury-rehabilitation" },
  { label: "Fracture Rehabilitation", href: "/services/fracture-rehabilitation" },
  { label: "Frozen Shoulder Treatment", href: "/services/frozen-shoulder-treatment" },
  { label: "Neurological Rehabilitation", href: "/services/neurological-rehabilitation" },
  { label: "Geriatric Physiotherapy", href: "/services/geriatric-physiotherapy" },
  { label: "Home Visit Physiotherapy", href: "/services/home-visit-physiotherapy" },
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
    text: "Care approaches based on individual conditions and requirements.",
  },
  {
    title: "Multiple Rehabilitation Services",
    text: "Support for neurological, orthopedic, pediatric and geriatric conditions.",
  },
  {
    title: "Clinic & Home Visit Options",
    text: "Enquiry options for both clinic appointments and home physiotherapy.",
  },
  {
    title: "Patient-Centered Approach",
    text: "Understanding patient needs and rehabilitation goals.",
  },
  {
    title: "Professional Network",
    text: "Connecting physiotherapists and healthcare institutions.",
  },
  {
    title: "Accessible Enquiry Support",
    text: "Easy booking through phone, WhatsApp and website forms.",
  },
] as const;

export const images = {
  hero: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2400&q=80",
  about: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1600&q=80",
  homeVisit:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
  caretaker:
    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1600&q=80",
  network:
    "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80",
  hospital:
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80",
  contact:
    "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1600&q=80",
  service:
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
};
