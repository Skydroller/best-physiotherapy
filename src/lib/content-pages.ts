export type ContentBlock =
  | { type: "paragraphs"; paragraphs: string[] }
  | { type: "bullets"; heading?: string; items: string[] }
  | { type: "cards"; heading?: string; cards: { title: string; text: string }[] }
  | { type: "steps"; heading?: string; steps: { title: string; text: string }[] }
  | { type: "faq"; heading?: string; items: { question: string; answer: string }[] }
  | { type: "note"; text: string }
  | { type: "cta"; heading: string; text: string; buttons: { label: string; href: string; style?: "primary" | "secondary" | "accent" }[] }
  | { type: "form"; form: "home" | "contact" | "caretaker-request" | "caretaker-job" | "network" | "partnership" };

export type ContentPage = {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  banner: {
    eyebrow?: string;
    heading: string;
    subheading: string;
    description?: string;
    image: string;
    buttons?: { label: string; href: string; style?: "primary" | "secondary" | "accent" }[];
  };
  sections: {
    heading?: string;
    blocks: ContentBlock[];
  }[];
};

export const contentPages: ContentPage[] = [
  {
    slug: "home-physiotherapy",
    seoTitle: "Home Physiotherapy Services in Raipur | B.E.S.T Physiotherapy",
    metaDescription:
      "Get professional physiotherapy at home in Raipur with B.E.S.T Physiotherapy and Rehabilitation Center. Enquire about home visits and rehabilitation support.",
    banner: {
      eyebrow: "Home Care",
      heading: "Professional Physiotherapy Care at Your Home",
      subheading:
        "Recovery and rehabilitation support, delivered with convenience and personal attention.",
      description:
        "Getting to a clinic can be difficult for people recovering from surgery, managing mobility challenges or living with physical limitations. B.E.S.T Physiotherapy and Rehabilitation Center offers home physiotherapy services in Raipur, helping patients access rehabilitation support in the comfort of their homes.",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Book a Home Visit", href: "#enquire", style: "primary" },
        { label: "Call Now: +91 9685829855", href: "tel:+919685829855", style: "accent" },
      ],
    },
    sections: [
      {
        heading: "Physiotherapy at Home Made Convenient",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Physiotherapy plays an important role in improving movement, strength, flexibility and physical function. For patients who find it difficult to travel, home-based physiotherapy can offer a more convenient way to receive care.",
              "Our home visit service is intended for patients who need rehabilitation support following an injury, surgery, illness or a condition affecting their movement and daily activities.",
              "Treatment plans are determined after an individual assessment by the physiotherapist.",
            ],
          },
        ],
      },
      {
        heading: "Who Can Benefit from Home Physiotherapy?",
        blocks: [
          {
            type: "bullets",
            items: [
              "Patients recovering from stroke or paralysis",
              "Individuals recovering after knee or hip replacement surgery",
              "Elderly individuals experiencing mobility difficulties",
              "Patients with back pain, neck pain or joint problems",
              "Individuals recovering from fractures or injuries",
              "Patients with neurological conditions",
              "People who have difficulty travelling to a physiotherapy clinic",
            ],
          },
        ],
      },
      {
        heading: "Our Home Physiotherapy Services",
        blocks: [
          {
            type: "cards",
            cards: [
              {
                title: "Neurological Rehabilitation",
                text: "Rehabilitation support for individuals experiencing movement and functional difficulties associated with neurological conditions.",
              },
              {
                title: "Post-Surgical Rehabilitation",
                text: "Physiotherapy support following procedures such as knee and hip replacement, based on medical advice and individual recovery needs.",
              },
              {
                title: "Pain Management",
                text: "Physiotherapy approaches for managing back pain, neck pain, joint discomfort and movement-related difficulties.",
              },
              {
                title: "Mobility and Balance Training",
                text: "Exercises and rehabilitation activities designed to support walking, balance, coordination and functional movement.",
              },
              {
                title: "Elderly Care Physiotherapy",
                text: "Age-appropriate rehabilitation support focused on mobility, strength, balance and maintaining independence.",
              },
              {
                title: "Injury Rehabilitation",
                text: "Support for recovery after fractures, sports injuries and other musculoskeletal conditions.",
              },
            ],
          },
        ],
      },
      {
        heading: "Why Choose Home Physiotherapy?",
        blocks: [
          {
            type: "bullets",
            items: [
              "Convenient care at home",
              "Individual assessment and rehabilitation planning",
              "Attention to patient comfort and mobility needs",
              "Reduced need for travel",
              "Progress monitoring and exercise guidance",
            ],
          },
          {
            type: "note",
            text: "Actual therapist availability and the treatment offered depend on the patient's location, condition and clinical assessment.",
          },
        ],
      },
      {
        heading: "Our Home Visit Process",
        blocks: [
          {
            type: "steps",
            steps: [
              {
                title: "Submit an Enquiry",
                text: "Share your contact details, location and rehabilitation requirements.",
              },
              {
                title: "Discuss Your Needs",
                text: "Our team contacts you to understand the patient's condition.",
              },
              {
                title: "Confirm Availability",
                text: "We check therapist availability in your area.",
              },
              {
                title: "Schedule the Visit",
                text: "A suitable appointment is coordinated.",
              },
              {
                title: "Begin Rehabilitation",
                text: "The physiotherapist assesses the patient and recommends an appropriate plan.",
              },
            ],
          },
        ],
      },
      {
        heading: "Home Visit Service Areas",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "B.E.S.T Physiotherapy and Rehabilitation Center is based in Raipur, Chhattisgarh.",
            ],
          },
          {
            type: "bullets",
            heading: "Suggested areas (subject to confirmation of actual service coverage)",
            items: [
              "Devendra Nagar",
              "Shankar Nagar",
              "Saddu",
              "Telibandha",
              "Pandri",
              "Mowa",
              "Other areas of Raipur",
            ],
          },
          {
            type: "note",
            text: "Not sure whether we provide home visits in your area? Contact our team to check availability.",
          },
        ],
      },
      {
        heading: "Frequently Asked Questions",
        blocks: [
          {
            type: "faq",
            items: [
              {
                question: "Do you provide physiotherapy at home in Raipur?",
                answer:
                  "Home physiotherapy enquiries can be submitted for locations in Raipur. Service availability is confirmed based on the patient's location and therapist availability.",
              },
              {
                question: "Who should consider home physiotherapy?",
                answer:
                  "It may be suitable for elderly patients, people recovering after surgery, individuals with mobility difficulties and patients who find travelling to a clinic challenging.",
              },
              {
                question: "How can I book a home physiotherapy visit?",
                answer:
                  "Call +91 9685829855 or submit the Home Visit Enquiry Form on this page.",
              },
              {
                question: "How much does a home physiotherapy session cost?",
                answer:
                  "The charges depend on the service requirement, location and session arrangement. Contact our team for current pricing.",
              },
              {
                question: "Can I book regular physiotherapy sessions?",
                answer:
                  "You can discuss a regular rehabilitation schedule with our team. The frequency and duration will depend on the patient's assessment and needs.",
              },
            ],
          },
          { type: "form", form: "home" },
          {
            type: "cta",
            heading: "Get Physiotherapy Support at Home",
            text: "Tell us about your rehabilitation needs and location. Our team will contact you to discuss the next steps.",
            buttons: [
              { label: "Book a Home Visit", href: "#enquire", style: "primary" },
              { label: "Call +91 9685829855", href: "tel:+919685829855", style: "accent" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "clinic-services",
    seoTitle: "Physiotherapy Clinic in Raipur | B.E.S.T Rehabilitation Center",
    metaDescription:
      "Explore physiotherapy and rehabilitation services at B.E.S.T Physiotherapy and Rehabilitation Center in Raipur. Contact us for clinic appointments.",
    banner: {
      eyebrow: "Clinic Care",
      heading: "Physiotherapy and Rehabilitation Care at Our Clinic",
      subheading:
        "Professional rehabilitation support to help you move better and improve everyday function.",
      description:
        "B.E.S.T Physiotherapy and Rehabilitation Center provides physiotherapy and rehabilitation services for individuals experiencing pain, injuries, movement limitations and recovery challenges. Our approach focuses on understanding each patient's condition and planning appropriate rehabilitation support based on their individual needs.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Book an Appointment", href: "/#appointment", style: "primary" },
        { label: "Call Now", href: "tel:+919685829855", style: "accent" },
      ],
    },
    sections: [
      {
        heading: "Physiotherapy Services Available",
        blocks: [
          {
            type: "cards",
            cards: [
              {
                title: "Orthopaedic Physiotherapy",
                text: "Rehabilitation support for musculoskeletal conditions affecting muscles, bones, joints and movement.",
              },
              {
                title: "Neurological Physiotherapy",
                text: "Support for patients experiencing movement and functional difficulties related to neurological conditions.",
              },
              {
                title: "Post-Surgical Rehabilitation",
                text: "Rehabilitation following orthopaedic surgeries, including knee and hip replacement, according to medical advice.",
              },
              {
                title: "Sports Injury Rehabilitation",
                text: "Physiotherapy support for individuals recovering from sports-related injuries and movement limitations.",
              },
              {
                title: "Pain Management",
                text: "Treatment approaches for back pain, neck pain, knee pain, shoulder pain and other musculoskeletal problems.",
              },
              {
                title: "Pediatric Physiotherapy",
                text: "Age-appropriate physiotherapy support for children who need help with movement, coordination and physical development.",
              },
              {
                title: "Geriatric Physiotherapy",
                text: "Rehabilitation support for older adults focused on mobility, strength, balance and functional independence.",
              },
            ],
          },
        ],
      },
      {
        heading: "Conditions We Help Address",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Our rehabilitation services cover a range of conditions. Visit our services section to explore individual condition pages.",
            ],
          },
          {
            type: "bullets",
            items: [
              "Stroke and paralysis",
              "Back pain and sciatica",
              "Neck pain and cervical conditions",
              "Knee pain and arthritis",
              "Parkinson's disease-related movement difficulties",
              "Cerebral palsy",
              "Total knee replacement recovery",
              "Hip replacement recovery",
              "ACL and sports injuries",
              "Fracture rehabilitation",
              "Frozen shoulder",
              "Age-related mobility difficulties",
            ],
          },
        ],
      },
      {
        heading: "Our Approach to Rehabilitation",
        blocks: [
          {
            type: "steps",
            steps: [
              {
                title: "Initial Assessment",
                text: "Understanding the patient's medical history, symptoms, movement limitations and rehabilitation goals.",
              },
              {
                title: "Individual Treatment Plan",
                text: "Developing an appropriate physiotherapy plan based on the assessment and relevant medical guidance.",
              },
              {
                title: "Guided Rehabilitation",
                text: "Providing suitable exercises and physiotherapy interventions according to the patient's needs.",
              },
              {
                title: "Progress Evaluation",
                text: "Reviewing the patient's progress and adjusting the rehabilitation plan when necessary.",
              },
              {
                title: "Home Exercise Guidance",
                text: "Providing guidance on suitable exercises and movement practices for continued rehabilitation.",
              },
            ],
          },
        ],
      },
      {
        blocks: [
          {
            type: "cta",
            heading: "Book a Clinic Appointment",
            text: "Looking for physiotherapy support in Raipur? Contact B.E.S.T Physiotherapy and Rehabilitation Center to discuss your condition and appointment requirements.",
            buttons: [
              { label: "Request an Appointment", href: "/#appointment", style: "primary" },
              { label: "Explore All Services", href: "/services/", style: "secondary" },
              { label: "Call Now", href: "tel:+919685829855", style: "accent" },
            ],
          },
          {
            type: "note",
            text: "Clinic street address, operating hours and exact location map can be updated once verified details are available.",
          },
        ],
      },
    ],
  },
  {
    slug: "about-us",
    seoTitle: "About B.E.S.T Physiotherapy and Rehabilitation Center | Raipur",
    metaDescription:
      "Learn about B.E.S.T Physiotherapy and Rehabilitation Center in Raipur and our approach to physiotherapy, rehabilitation and patient-focused care.",
    banner: {
      eyebrow: "About Us",
      heading: "About B.E.S.T Physiotherapy and Rehabilitation Center",
      subheading: "Supporting better movement, rehabilitation and everyday independence.",
      image:
        "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Connect With Our Team", href: "/contact-us/", style: "primary" },
        { label: "Our Services", href: "/services/", style: "secondary" },
      ],
    },
    sections: [
      {
        heading: "Who We Are",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "B.E.S.T Physiotherapy and Rehabilitation Center is a physiotherapy and rehabilitation service based in Raipur, Chhattisgarh.",
              "We aim to support individuals experiencing pain, injuries, mobility challenges and recovery-related difficulties through appropriate physiotherapy and rehabilitation services.",
              "We understand that every patient's condition and recovery journey is different. Our approach focuses on understanding individual requirements and providing suitable rehabilitation guidance.",
            ],
          },
        ],
      },
      {
        heading: "Our Mission",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Our mission is to make physiotherapy and rehabilitation support accessible to individuals who need help improving their movement, physical function and quality of life.",
              "We aim to provide patient-focused care through appropriate assessment, rehabilitation planning and ongoing guidance.",
            ],
          },
        ],
      },
      {
        heading: "Our Vision",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Our vision is to become a trusted physiotherapy and rehabilitation center, supporting individuals and families through their recovery journeys.",
            ],
          },
        ],
      },
      {
        heading: "Our Approach to Patient Care",
        blocks: [
          {
            type: "cards",
            cards: [
              {
                title: "Individual Attention",
                text: "Every patient has different rehabilitation requirements. We believe in understanding individual needs before planning treatment.",
              },
              {
                title: "Patient-Centred Rehabilitation",
                text: "We focus on the patient's comfort, functional goals and rehabilitation requirements.",
              },
              {
                title: "Professional Guidance",
                text: "Physiotherapy and rehabilitation should be guided by appropriate assessment and professional expertise.",
              },
              {
                title: "Consistent Support",
                text: "Rehabilitation often requires time, consistency and follow-up. We encourage patients to remain engaged with their recommended treatment plans.",
              },
              {
                title: "Family Involvement",
                text: "Where appropriate, we encourage family members and caregivers to understand the patient's rehabilitation needs and support their recovery journey.",
              },
            ],
          },
        ],
      },
      {
        heading: "Our Areas of Rehabilitation",
        blocks: [
          {
            type: "bullets",
            items: [
              "Orthopaedic Physiotherapy",
              "Neurological Rehabilitation",
              "Post-Surgical Rehabilitation",
              "Sports Injury Rehabilitation",
              "Pediatric Physiotherapy",
              "Geriatric Physiotherapy",
              "Home Visit Physiotherapy",
            ],
          },
        ],
      },
      {
        heading: "Our Commitment",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "At B.E.S.T Physiotherapy and Rehabilitation Center, we aim to create a supportive environment where patients can discuss their concerns, understand their rehabilitation options and work towards their functional goals.",
            ],
          },
          {
            type: "cta",
            heading: "Connect With Our Team",
            text: "Have questions about physiotherapy, rehabilitation or home visits? Reach out to discuss your requirements.",
            buttons: [
              { label: "Contact Us", href: "/contact-us/", style: "primary" },
              { label: "Meet Our Team", href: "/our-team/", style: "secondary" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "our-team",
    seoTitle: "Our Physiotherapy Team in Raipur | B.E.S.T Rehabilitation Center",
    metaDescription:
      "Meet the physiotherapy professionals at B.E.S.T Physiotherapy and Rehabilitation Center in Raipur. Explore their qualifications and specializations.",
    banner: {
      eyebrow: "Our Team",
      heading: "Meet Our Physiotherapy Team",
      subheading: "Dedicated professionals supporting your rehabilitation journey.",
      description:
        "Effective rehabilitation requires professional guidance, appropriate assessment and an understanding of each patient's needs. At B.E.S.T Physiotherapy and Rehabilitation Center, our team page introduces the professionals involved in delivering physiotherapy and rehabilitation services.",
      image:
        "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Book an Appointment", href: "/#appointment", style: "primary" },
        { label: "Join Our Network", href: "/join-our-network/", style: "secondary" },
      ],
    },
    sections: [
      {
        heading: "Our Professionals",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Verified physiotherapist profiles will be published here with confirmed qualifications, experience, specializations and registration details.",
              "We only publish team information that has been verified, so patients can trust the professionals supporting their rehabilitation.",
            ],
          },
          {
            type: "note",
            text: "Team member names, qualifications, experience and photographs will be added once verified details are available.",
          },
        ],
      },
      {
        heading: "Our Team's Areas of Expertise",
        blocks: [
          {
            type: "bullets",
            items: [
              "Orthopaedic Physiotherapy",
              "Neurological Rehabilitation",
              "Sports Injury Rehabilitation",
              "Pediatric Physiotherapy",
              "Post-Surgical Rehabilitation",
              "Geriatric Physiotherapy",
            ],
          },
        ],
      },
      {
        heading: "Work With Our Network",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Are you a qualified physiotherapist interested in working with B.E.S.T? Register through our Join B.E.S.T Network page.",
            ],
          },
          {
            type: "cta",
            heading: "Join Our Physiotherapy Network",
            text: "Share your qualifications, experience and preferred service locations with our team.",
            buttons: [
              { label: "Register as a Physiotherapist", href: "/join-our-network/", style: "primary" },
              { label: "Book an Appointment", href: "/#appointment", style: "secondary" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "caretaker-services",
    seoTitle: "Caretaker Services in Raipur | B.E.S.T Physiotherapy",
    metaDescription:
      "Submit an enquiry for caretaker support in Raipur through B.E.S.T. Share your care requirements and availability needs with our team.",
    banner: {
      eyebrow: "Caretaker Support",
      heading: "Care and Support for Your Loved Ones",
      subheading: "Helping families connect with suitable caretaker support.",
      description:
        "Finding dependable care support for a family member can be challenging. B.E.S.T provides an enquiry facility for families looking for caretaker assistance for elderly individuals, patients and people who need help with everyday activities. Our team can discuss your requirements and check the availability of suitable caretaker support.",
      image:
        "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Request a Caretaker", href: "#request", style: "primary" },
        { label: "Call Now", href: "tel:+919685829855", style: "accent" },
      ],
    },
    sections: [
      {
        heading: "Caretaker Support for Different Needs",
        blocks: [
          {
            type: "cards",
            cards: [
              {
                title: "Elderly Care Support",
                text: "Assistance for older adults who need help with daily routines and general personal support.",
              },
              {
                title: "Patient Care Assistance",
                text: "Non-medical assistance for individuals who need support during recovery or everyday activities.",
              },
              {
                title: "Post-Hospitalisation Support",
                text: "General caregiving assistance for individuals returning home after a hospital stay.",
              },
              {
                title: "Daily Living Assistance",
                text: "Support with suitable everyday activities based on the agreed caregiving responsibilities.",
              },
            ],
          },
        ],
      },
      {
        heading: "Types of Care Arrangements",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: ["Families can enquire about their preferred arrangement:"],
          },
          {
            type: "bullets",
            items: [
              "Hourly support",
              "Day shift",
              "Night shift",
              "24-hour support",
              "Full-time support",
            ],
          },
          {
            type: "note",
            text: "Actual arrangements depend on caretaker availability and the agreed scope of work.",
          },
        ],
      },
      {
        heading: "Looking for Caretaker Work?",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "We also invite individuals interested in caretaker opportunities to submit their applications.",
              "If you have relevant caregiving experience and are interested in working with us, share your details through the Caretaker Application Form.",
            ],
          },
          { type: "form", form: "caretaker-job" },
        ],
      },
      {
        heading: "Important Scope of Care",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "Caretaker services refer to non-medical caregiving and everyday assistance.",
              "Medical procedures, nursing duties, medication administration and clinical care should only be provided by appropriately qualified and authorised professionals where applicable. Caretaker availability does not imply that clinical or nursing services are included.",
            ],
          },
        ],
      },
      {
        heading: "Frequently Asked Questions",
        blocks: [
          {
            type: "faq",
            items: [
              {
                question: "How can I request a caretaker?",
                answer:
                  "Submit the Caretaker Request Form with the patient's requirements, location and preferred schedule.",
              },
              {
                question: "Can I request a caretaker for elderly family members?",
                answer:
                  "Yes. You can submit an enquiry explaining the support required by your family member.",
              },
              {
                question: "Do you offer 24-hour caretaker support?",
                answer:
                  "You can request a 24-hour arrangement. Availability must be confirmed by our team.",
              },
              {
                question: "Can I apply for caretaker work?",
                answer:
                  "Yes. Use the caretaker application form to share your experience and availability.",
              },
              {
                question: "Are medical services included in caretaker support?",
                answer:
                  "Caretaker support is intended for non-medical assistance unless a separate, appropriately qualified clinical service has been explicitly arranged.",
              },
            ],
          },
          { type: "form", form: "caretaker-request" },
          {
            type: "cta",
            heading: "Tell Us What Kind of Care Support You Need",
            text: "Share your requirements with our team so we can discuss suitable available arrangements.",
            buttons: [
              { label: "Request a Caretaker", href: "#request", style: "primary" },
              { label: "Apply for a Job", href: "#job", style: "secondary" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "join-our-network",
    seoTitle: "Join B.E.S.T Physiotherapy Network | Physiotherapist Registration",
    metaDescription:
      "Qualified physiotherapists can register with B.E.S.T Physiotherapy and Rehabilitation Center to express interest in professional network opportunities.",
    banner: {
      eyebrow: "Professionals",
      heading: "Join the B.E.S.T Physiotherapy Network",
      subheading:
        "Connect with us and explore professional opportunities in physiotherapy and rehabilitation.",
      description:
        "B.E.S.T Physiotherapy and Rehabilitation Center welcomes qualified physiotherapists who are interested in connecting with our professional network. If you are a physiotherapist looking to explore clinic-based, home visit or other rehabilitation-related opportunities, submit your professional details through our registration form.",
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Register as a Physiotherapist", href: "#register", style: "primary" },
      ],
    },
    sections: [
      {
        heading: "Who Can Apply?",
        blocks: [
          {
            type: "bullets",
            items: [
              "A recognised physiotherapy qualification",
              "Relevant professional registration, where applicable",
              "Knowledge of physiotherapy assessment and rehabilitation",
              "Professional communication skills",
              "An interest in patient-focused care",
              "Availability for the relevant service locations",
            ],
          },
        ],
      },
      {
        heading: "Areas of Professional Interest",
        blocks: [
          {
            type: "bullets",
            items: [
              "Orthopaedic Physiotherapy",
              "Neurological Rehabilitation",
              "Sports Physiotherapy",
              "Pediatric Physiotherapy",
              "Geriatric Physiotherapy",
              "Post-Surgical Rehabilitation",
              "Home Visit Physiotherapy",
            ],
          },
        ],
      },
      {
        heading: "Why Register With Us?",
        blocks: [
          {
            type: "bullets",
            items: [
              "Opportunity to connect with a physiotherapy network",
              "Possibility of exploring suitable professional assignments",
              "Opportunity to indicate your preferred service locations",
              "A channel to share your qualifications and experience",
            ],
          },
          {
            type: "note",
            text: "Registration does not guarantee employment, assignments or a fixed number of patients. All applications are subject to verification and available opportunities.",
          },
        ],
      },
      {
        heading: "Registration Process",
        blocks: [
          {
            type: "steps",
            steps: [
              {
                title: "Submit your professional details",
                text: "Share your contact information and preferred locations.",
              },
              {
                title: "Share your qualifications and experience",
                text: "Tell us about your specialization and background.",
              },
              {
                title: "Application review",
                text: "Our team reviews your application.",
              },
              {
                title: "Follow-up if needed",
                text: "We may contact you for additional information or verification.",
              },
              {
                title: "Opportunity discussion",
                text: "Suitable opportunities may be discussed based on availability and requirements.",
              },
            ],
          },
          { type: "form", form: "network" },
          {
            type: "cta",
            heading: "Take the Next Step in Your Professional Journey",
            text: "Register your interest and connect with the B.E.S.T team.",
            buttons: [
              { label: "Register as a Physiotherapist", href: "#register", style: "primary" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "hospital-partnership",
    seoTitle: "Hospital Physiotherapy Partnership and Staffing | B.E.S.T",
    metaDescription:
      "Hospitals and healthcare institutions in Raipur can contact B.E.S.T for physiotherapy staffing and rehabilitation partnership enquiries.",
    banner: {
      eyebrow: "Partnerships",
      heading: "Hospital and Healthcare Partnerships",
      subheading:
        "Connecting healthcare institutions with physiotherapy and rehabilitation support.",
      description:
        "B.E.S.T Physiotherapy and Rehabilitation Center welcomes enquiries from hospitals, healthcare institutions and medical organisations interested in physiotherapy-related collaboration and staffing support. We invite hospitals to share their requirements so our team can understand the scope of work and discuss potential partnership arrangements.",
      image:
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Discuss a Partnership", href: "#enquire", style: "primary" },
      ],
    },
    sections: [
      {
        heading: "Our Partnership Opportunities",
        blocks: [
          {
            type: "cards",
            cards: [
              {
                title: "Physiotherapy Staffing Enquiries",
                text: "Hospitals can enquire about physiotherapy staffing requirements based on their operational needs.",
              },
              {
                title: "OPD Physiotherapy Support",
                text: "Enquiries related to outpatient physiotherapy services and rehabilitation support.",
              },
              {
                title: "IPD Physiotherapy Support",
                text: "Enquiries regarding physiotherapy support for admitted patients, subject to appropriate staffing and professional arrangements.",
              },
              {
                title: "Rehabilitation Department Support",
                text: "Discuss potential requirements related to physiotherapy and rehabilitation department operations.",
              },
              {
                title: "Custom Healthcare Collaboration",
                text: "Share specific requirements for staffing, rehabilitation services or institutional collaboration.",
              },
            ],
          },
        ],
      },
      {
        heading: "Who Can Contact Us?",
        blocks: [
          {
            type: "bullets",
            items: [
              "Hospitals",
              "Multi-speciality healthcare centres",
              "Nursing homes",
              "Rehabilitation facilities",
              "Healthcare institutions",
              "Medical organisations",
            ],
          },
        ],
      },
      {
        heading: "How Partnership Enquiries Work",
        blocks: [
          {
            type: "steps",
            steps: [
              {
                title: "Share institution details",
                text: "Tell us about your hospital or healthcare organisation.",
              },
              {
                title: "Explain the requirement",
                text: "Describe the physiotherapy or staffing need.",
              },
              {
                title: "Share staffing expectations",
                text: "Mention the number of professionals and expected duty schedule.",
              },
              {
                title: "Requirement review",
                text: "Our team reviews the requirement.",
              },
              {
                title: "Discussion of next steps",
                text: "We contact you to discuss feasibility and potential collaboration.",
              },
            ],
          },
          { type: "form", form: "partnership" },
          {
            type: "cta",
            heading: "Let's Discuss Your Healthcare Staffing Requirements",
            text: "Share your institution's requirements with us. Our team will contact you to discuss the scope of a possible collaboration.",
            buttons: [
              { label: "Submit Partnership Enquiry", href: "#enquire", style: "primary" },
            ],
          },
          {
            type: "note",
            text: "All partnerships are subject to professional credential verification, staffing availability, agreed scope and applicable requirements.",
          },
        ],
      },
    ],
  },
  {
    slug: "contact-us",
    seoTitle: "Contact B.E.S.T Physiotherapy and Rehabilitation Center | Raipur",
    metaDescription:
      "Contact B.E.S.T Physiotherapy and Rehabilitation Center in Raipur for clinic appointments, home physiotherapy, caretaker enquiries and partnerships.",
    banner: {
      eyebrow: "Contact",
      heading: "Get in Touch With B.E.S.T",
      subheading: "We are here to help you with your physiotherapy and rehabilitation enquiries.",
      description:
        "Whether you are looking for physiotherapy treatment, home visit services, caretaker assistance or a professional partnership, our team is available to discuss your requirements.",
      image:
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1600&q=80",
      buttons: [
        { label: "Call Now", href: "tel:+919685829855", style: "accent" },
        { label: "WhatsApp Us", href: "https://wa.me/919685829855", style: "secondary" },
        { label: "Send an Enquiry", href: "#enquire", style: "primary" },
      ],
    },
    sections: [
      {
        heading: "Contact Information",
        blocks: [
          {
            type: "cards",
            cards: [
              {
                title: "Phone",
                text: "+91 9685829855",
              },
              {
                title: "Email",
                text: "bhuneshwarpatel1998@gmail.com",
              },
              {
                title: "Location",
                text: "Raipur, Chhattisgarh, India",
              },
            ],
          },
          { type: "form", form: "contact" },
        ],
      },
      {
        heading: "Visit Our Center",
        blocks: [
          {
            type: "paragraphs",
            paragraphs: [
              "We are based in Raipur, Chhattisgarh. Contact us to confirm the clinic address and plan your visit.",
            ],
          },
          {
            type: "note",
            text: "A verified Google Maps location will be embedded here after the complete clinic address is confirmed.",
          },
        ],
      },
      {
        heading: "Frequently Asked Questions",
        blocks: [
          {
            type: "faq",
            items: [
              {
                question: "How can I book a physiotherapy appointment?",
                answer:
                  "Call +91 9685829855 or submit an appointment enquiry through our website.",
              },
              {
                question: "Do you provide home physiotherapy?",
                answer:
                  "You can enquire about home visit physiotherapy in Raipur. Availability depends on location and therapist scheduling.",
              },
              {
                question: "How can I enquire about caretaker services?",
                answer:
                  "Visit our Caretaker Services page and submit the Caretaker Request Form.",
              },
              {
                question: "How can a physiotherapist join your network?",
                answer:
                  "Visit the Join B.E.S.T Network page and complete the registration form.",
              },
              {
                question: "How can hospitals discuss partnerships?",
                answer:
                  "Hospitals and healthcare institutions can use the Hospital Partnership page to submit their requirements.",
              },
            ],
          },
          {
            type: "cta",
            heading: "Have Questions? Let's Talk.",
            text: "Contact our team for information about physiotherapy, rehabilitation and other services.",
            buttons: [
              { label: "Call +91 9685829855", href: "tel:+919685829855", style: "accent" },
              { label: "WhatsApp Us", href: "https://wa.me/919685829855", style: "secondary" },
            ],
          },
        ],
      },
    ],
  },
];

export function getContentPage(slug: string) {
  return contentPages.find((page) => page.slug === slug);
}

export function getContentPageSlugs() {
  return contentPages.map((page) => page.slug);
}
