export type ServiceSection = {
  heading: string;
  paragraphs: string[];
  items: string[];
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServicePage = {
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  ctaLabel: string;
  intro: string[];
  sections: ServiceSection[];
  faqs: ServiceFaq[];
};

export const servicePages: ServicePage[] = [
  {
    "slug": "stroke-paralysis-rehabilitation",
    "order": 1,
    "title": "Stroke & Paralysis Rehabilitation",
    "subtitle": "Supporting Your Journey Towards Better Movement and Independence",
    "seoTitle": "Stroke & Paralysis Rehabilitation in Raipur | B.E.S.T Physiotherapy",
    "metaDescription": "Looking for stroke and paralysis rehabilitation in Raipur? B.E.S.T Physiotherapy provides rehabilitation support focused on mobility, strength, balance and functional independence.",
    "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Stroke Rehabilitation Consultation",
    "intro": [
      "A stroke or paralysis can significantly affect a person's ability to move, balance, walk and perform everyday activities. Rehabilitation plays an important role in helping individuals work towards improving their physical abilities and maintaining independence.",
      "At B.E.S.T Physiotherapy and Rehabilitation Center, Raipur, we provide physiotherapy and rehabilitation support for individuals experiencing movement difficulties following a stroke or paralysis."
    ],
    "sections": [
      {
        "heading": "Understanding Stroke and Paralysis",
        "paragraphs": [
          "A stroke occurs when the blood supply to a part of the brain is interrupted or when bleeding affects the brain. It can result in weakness, reduced coordination, balance difficulties and movement limitations.",
          "The effects vary from person to person, depending on the affected area and severity."
        ],
        "items": []
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may help individuals work towards:"
        ],
        "items": [
          "Improving muscle strength and movement.",
          "Developing better balance and coordination.",
          "Improving sitting, standing and walking abilities.",
          "Practising functional daily activities.",
          "Managing movement limitations.",
          "Supporting greater physical independence."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "The rehabilitation approach may include:"
        ],
        "items": [
          "Individual movement assessment.",
          "Therapeutic exercises.",
          "Balance and coordination training.",
          "Walking and mobility practice.",
          "Functional movement exercises.",
          "Progress monitoring.",
          "The rehabilitation plan is based on the individual's condition, abilities and professional assessment."
        ]
      },
      {
        "heading": "Why Choose B.E.S.T?",
        "paragraphs": [],
        "items": [
          "Individual rehabilitation planning.",
          "Support for different neurological conditions.",
          "Clinic and home-visit enquiry options.",
          "Patient-focused rehabilitation approach.",
          "Accessible appointment support in Raipur."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can physiotherapy help after a stroke?",
        "answer": "Physiotherapy can support rehabilitation by working on strength, balance, coordination and functional movement."
      },
      {
        "question": "When should stroke rehabilitation begin?",
        "answer": "Rehabilitation timing should be decided by the treating medical team based on the patient's medical stability and condition."
      },
      {
        "question": "Is home physiotherapy available?",
        "answer": "You can contact B.E.S.T to enquire about home physiotherapy availability in your area."
      }
    ]
  },
  {
    "slug": "back-pain-sciatica-treatment",
    "order": 2,
    "title": "Back Pain & Sciatica Treatment",
    "subtitle": "Move Comfortably. Live Without Unnecessary Movement Restrictions.",
    "seoTitle": "Back Pain & Sciatica Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Get physiotherapy support for back pain and sciatica in Raipur. Enquire about personalized rehabilitation and mobility care at B.E.S.T Physiotherapy.",
    "image": "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Back Pain Physiotherapy",
    "intro": [
      "Back pain can affect everyday activities, work, sleep and overall mobility. Whether you experience occasional discomfort or persistent back pain, understanding the cause is an important step towards appropriate care.",
      "B.E.S.T Physiotherapy and Rehabilitation Center offers physiotherapy services for individuals experiencing back pain and sciatica-related movement difficulties in Raipur."
    ],
    "sections": [
      {
        "heading": "Understanding Back Pain and Sciatica",
        "paragraphs": [
          "Back pain may develop due to several factors, including muscle strain, movement patterns, physical inactivity, injuries and certain spinal conditions.",
          "Sciatica refers to pain associated with irritation or compression of the sciatic nerve. It may cause pain travelling from the lower back towards the buttock and leg."
        ],
        "items": []
      },
      {
        "heading": "Common Symptoms",
        "paragraphs": [],
        "items": [
          "Lower back discomfort.",
          "Pain while sitting or standing.",
          "Stiffness and restricted movement.",
          "Pain radiating towards the leg.",
          "Tingling or numbness.",
          "Difficulty performing daily activities."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may help with:"
        ],
        "items": [
          "Improving flexibility and mobility.",
          "Strengthening supporting muscles.",
          "Improving movement patterns.",
          "Developing appropriate exercise habits.",
          "Supporting better posture and body mechanics.",
          "Managing functional limitations."
        ]
      },
      {
        "heading": "Our Physiotherapy Approach",
        "paragraphs": [
          "Depending on individual assessment, rehabilitation may involve:"
        ],
        "items": [
          "Movement and mobility assessment.",
          "Therapeutic exercises.",
          "Stretching and strengthening.",
          "Posture and movement education.",
          "Functional rehabilitation exercises."
        ]
      },
      {
        "heading": "Why Choose B.E.S.T?",
        "paragraphs": [],
        "items": [
          "Individual attention to back-related concerns.",
          "Rehabilitation-focused approach.",
          "Clinic and home-visit enquiry options.",
          "Support for improving mobility and function."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can physiotherapy help with lower back pain?",
        "answer": "Physiotherapy may help improve movement, strength and function in many types of lower back pain."
      },
      {
        "question": "Can sciatica be managed through physiotherapy?",
        "answer": "Depending on the underlying cause, physiotherapy may help manage symptoms and improve physical function."
      },
      {
        "question": "Should I exercise when experiencing back pain?",
        "answer": "Exercise selection should depend on your condition. Consult a qualified healthcare professional before starting a rehabilitation programme."
      }
    ]
  },
  {
    "slug": "neck-pain-cervical-rehabilitation",
    "order": 3,
    "title": "Neck Pain & Cervical Rehabilitation",
    "subtitle": "Better Neck Movement Starts With the Right Care.",
    "seoTitle": "Neck Pain & Cervical Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Looking for cervical pain treatment in Raipur? Enquire about physiotherapy support for neck pain, stiffness and movement difficulties at B.E.S.T.",
    "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Cervical Physiotherapy",
    "intro": [
      "Neck pain and cervical discomfort can affect daily activities, working hours, sleep and overall comfort. Long working hours, prolonged screen use, injuries and certain cervical spine conditions may contribute to neck-related problems.",
      "At B.E.S.T Physiotherapy and Rehabilitation Center, we provide physiotherapy and rehabilitation support for individuals experiencing neck pain and cervical movement difficulties."
    ],
    "sections": [
      {
        "heading": "Understanding Cervical Conditions",
        "paragraphs": [
          "The cervical spine consists of seven vertebrae in the neck region. Problems affecting the muscles, joints, discs or surrounding structures can lead to pain, stiffness and restricted movement.",
          "Some individuals may also experience symptoms extending towards the shoulders and arms."
        ],
        "items": []
      },
      {
        "heading": "Common Symptoms",
        "paragraphs": [],
        "items": [
          "Neck pain and stiffness.",
          "Difficulty turning the head.",
          "Shoulder discomfort.",
          "Pain extending towards the arms.",
          "Reduced neck mobility.",
          "Discomfort during prolonged sitting."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may help individuals work towards:"
        ],
        "items": [
          "Improving neck mobility.",
          "Reducing movement-related discomfort.",
          "Improving muscle strength.",
          "Developing better posture habits.",
          "Improving shoulder and upper-body movement.",
          "Supporting everyday functional activities."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Based on professional assessment, treatment may include:"
        ],
        "items": [
          "Neck movement assessment.",
          "Therapeutic exercises.",
          "Gentle mobility exercises.",
          "Muscle strengthening.",
          "Posture education.",
          "Functional movement training."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can physiotherapy help with cervical pain?",
        "answer": "Physiotherapy may help improve mobility, strength and physical function depending on the underlying condition."
      },
      {
        "question": "Does prolonged mobile or laptop use contribute to neck pain?",
        "answer": "Prolonged screen use and sustained positions may contribute to neck discomfort in some individuals."
      },
      {
        "question": "Is home physiotherapy available?",
        "answer": "Contact our team to enquire about home-visit services in Raipur."
      }
    ]
  },
  {
    "slug": "knee-pain-arthritis-management",
    "order": 4,
    "title": "Knee Pain & Arthritis Management",
    "subtitle": "Better Knee Movement for a More Active Life.",
    "seoTitle": "Knee Pain & Arthritis Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Physiotherapy support for knee pain, arthritis and mobility difficulties in Raipur. Contact B.E.S.T Physiotherapy for an appointment.",
    "image": "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Knee Pain Physiotherapy",
    "intro": [
      "Knee pain can make everyday activities such as walking, climbing stairs, standing and sitting difficult. It may occur due to injuries, arthritis, age-related changes or other joint conditions.",
      "B.E.S.T Physiotherapy and Rehabilitation Center provides physiotherapy and rehabilitation support for individuals experiencing knee pain and arthritis-related mobility limitations."
    ],
    "sections": [
      {
        "heading": "Understanding Knee Pain and Arthritis",
        "paragraphs": [
          "The knee is an important weight-bearing joint that supports walking, standing and several everyday movements.",
          "Arthritis can affect the knee joint and may cause pain, stiffness, swelling and reduced mobility."
        ],
        "items": []
      },
      {
        "heading": "Common Symptoms",
        "paragraphs": [],
        "items": [
          "Knee pain during walking.",
          "Joint stiffness.",
          "Difficulty climbing stairs.",
          "Discomfort while standing.",
          "Reduced knee flexibility.",
          "Difficulty getting up from a chair."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may help with:"
        ],
        "items": [
          "Improving knee joint mobility.",
          "Strengthening surrounding muscles.",
          "Improving walking ability.",
          "Supporting balance and coordination.",
          "Improving functional movement.",
          "Maintaining physical activity."
        ]
      },
      {
        "heading": "Our Physiotherapy Approach",
        "paragraphs": [
          "Depending on assessment, rehabilitation may include:"
        ],
        "items": [
          "Knee movement assessment.",
          "Muscle strengthening exercises.",
          "Flexibility exercises.",
          "Balance training.",
          "Walking and mobility exercises.",
          "Functional activity training."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can physiotherapy help with knee arthritis?",
        "answer": "Physiotherapy can help improve strength, movement and functional abilities for many people with knee arthritis."
      },
      {
        "question": "Is walking recommended for knee pain?",
        "answer": "Appropriate physical activity can be beneficial, but the type and amount should be guided by individual symptoms and assessment."
      },
      {
        "question": "Can elderly people receive knee physiotherapy at home?",
        "answer": "You can enquire about home-visit physiotherapy availability with our team."
      }
    ]
  },
  {
    "slug": "parkinsons-rehabilitation",
    "order": 5,
    "title": "Parkinson's Rehabilitation",
    "subtitle": "Supporting Movement, Balance and Everyday Activities.",
    "seoTitle": "Parkinson's Disease Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Enquire about Parkinson's rehabilitation and physiotherapy support in Raipur. Focus on movement, balance, walking and functional independence.",
    "image": "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Enquire About Parkinson's Rehabilitation",
    "intro": [
      "Parkinson's disease is a neurological condition that can affect movement, coordination and balance. Individuals may experience changes in walking patterns, muscle stiffness and difficulty performing everyday activities.",
      "At B.E.S.T Physiotherapy and Rehabilitation Center, we offer rehabilitation enquiry and physiotherapy support for individuals experiencing Parkinson's-related movement difficulties."
    ],
    "sections": [
      {
        "heading": "Understanding Parkinson's Disease",
        "paragraphs": [
          "Parkinson's disease affects the nervous system and can gradually influence the way a person moves.",
          "Symptoms and their severity vary between individuals."
        ],
        "items": []
      },
      {
        "heading": "Common Movement Difficulties",
        "paragraphs": [],
        "items": [
          "Tremors or shaking.",
          "Muscle stiffness.",
          "Slower movement.",
          "Balance difficulties.",
          "Changes in walking patterns.",
          "Difficulty starting or changing movements."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may support individuals in:"
        ],
        "items": [
          "Improving movement and mobility.",
          "Practising balance and coordination.",
          "Maintaining flexibility.",
          "Improving walking patterns.",
          "Building strength.",
          "Practising functional activities."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Depending on individual requirements, rehabilitation may include:"
        ],
        "items": [
          "Movement and balance assessment.",
          "Walking practice.",
          "Strengthening exercises.",
          "Flexibility training.",
          "Coordination activities.",
          "Functional movement exercises."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is physiotherapy useful for Parkinson's disease?",
        "answer": "Physiotherapy can help address movement, balance, flexibility and functional challenges associated with Parkinson's disease."
      },
      {
        "question": "Can physiotherapy improve walking?",
        "answer": "Appropriate gait and mobility training may help improve walking ability and movement strategies."
      },
      {
        "question": "Is long-term rehabilitation required?",
        "answer": "Parkinson's disease is a progressive condition, and rehabilitation needs may change over time. Ongoing care should be individualized."
      }
    ]
  },
  {
    "slug": "cerebral-palsy-rehabilitation",
    "order": 6,
    "title": "Cerebral Palsy Rehabilitation",
    "subtitle": "Supporting Development, Movement and Functional Independence.",
    "seoTitle": "Cerebral Palsy Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Enquire about cerebral palsy physiotherapy and rehabilitation support in Raipur for children and individuals with movement and coordination difficulties.",
    "image": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Enquire About Cerebral Palsy Rehabilitation",
    "intro": [
      "Cerebral palsy is a group of conditions affecting movement, muscle control, posture and coordination. It generally develops due to changes in the developing brain.",
      "Every individual with cerebral palsy has different abilities and rehabilitation requirements.",
      "B.E.S.T Physiotherapy and Rehabilitation Center offers physiotherapy and rehabilitation enquiry services for individuals experiencing cerebral palsy-related movement difficulties."
    ],
    "sections": [
      {
        "heading": "Understanding Cerebral Palsy",
        "paragraphs": [
          "Cerebral palsy may affect muscle tone, coordination, posture, balance and movement.",
          "The condition can vary significantly from one individual to another."
        ],
        "items": []
      },
      {
        "heading": "Common Challenges",
        "paragraphs": [],
        "items": [
          "Muscle stiffness or weakness.",
          "Delayed motor development.",
          "Difficulty maintaining balance.",
          "Movement and coordination difficulties.",
          "Walking and posture challenges.",
          "Difficulties with everyday physical activities."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may support:"
        ],
        "items": [
          "Motor skill development.",
          "Improved movement and flexibility.",
          "Balance and coordination.",
          "Postural control.",
          "Strength and functional mobility.",
          "Participation in daily activities."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Based on the individual's age and assessment, rehabilitation may include:"
        ],
        "items": [
          "Movement and developmental assessment.",
          "Therapeutic exercises.",
          "Balance activities.",
          "Mobility training.",
          "Postural control exercises.",
          "Functional movement practice."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can physiotherapy help children with cerebral palsy?",
        "answer": "Physiotherapy can support motor development, mobility and functional abilities in children with cerebral palsy."
      },
      {
        "question": "Does every child require the same rehabilitation programme?",
        "answer": "No. Rehabilitation should be planned according to the child's abilities, needs and individual assessment."
      },
      {
        "question": "Can parents participate in rehabilitation?",
        "answer": "Family participation and appropriate home activities can be important parts of a child's rehabilitation programme."
      }
    ]
  },
  {
    "slug": "pediatric-physiotherapy",
    "order": 7,
    "title": "Paediatric Physiotherapy & Rehabilitation",
    "subtitle": "Helping children improve movement, independence and participation in daily activities.",
    "seoTitle": "Paediatric Physiotherapy & Rehabilitation in Raipur | B.E.S.T",
    "metaDescription": "Specialized child-friendly paediatric physiotherapy in Raipur for cerebral palsy, developmental delay, autism motor needs, Down syndrome and more. Clinic and home visit available.",
    "image": "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Paediatric Physiotherapy",
    "intro": [
      "At B.E.S.T Physiotherapy & Rehabilitation Center, we provide specialized, child-friendly physiotherapy and rehabilitation services to support children's movement, motor development, balance, coordination, strength and functional independence.",
      "Our goal is to help every child achieve their maximum developmental potential through individualized, goal-oriented rehabilitation and family-centered care.",
      "Give your child the right rehabilitation support with clinic appointments, home-visit physiotherapy and WhatsApp booking."
    ],
    "sections": [
      {
        "heading": "About Our Paediatric Rehabilitation",
        "paragraphs": [
          "Paediatric physiotherapy focuses on age-appropriate assessment and therapy that supports motor development, functional mobility and participation in everyday activities.",
          "We work closely with parents and caregivers so progress continues beyond clinic sessions through guided home practice and education."
        ],
        "items": []
      },
      {
        "heading": "Conditions We Support",
        "paragraphs": [
          "We provide paediatric physiotherapy support for a range of neurological, developmental and musculoskeletal conditions in children."
        ],
        "items": [
          "Cerebral Palsy (CP)",
          "Developmental Delay",
          "Autism Spectrum Disorder (ASD) – Motor and functional rehabilitation",
          "Down Syndrome",
          "Spina Bifida",
          "Muscular Dystrophy",
          "Hypotonia (Low Muscle Tone)",
          "High Risk Infants – Developmental follow-up",
          "Gait Abnormalities",
          "Neurological and Musculoskeletal Disorders in Children"
        ]
      },
      {
        "heading": "Our Paediatric Physiotherapy Services",
        "paragraphs": [
          "Therapy plans are individualized after assessment and may include the following paediatric rehabilitation approaches."
        ],
        "items": [
          "Early Intervention Physiotherapy",
          "Neurodevelopmental Therapy (NDT)",
          "Trunk Control Training",
          "Balance and Coordination Training",
          "Gross Motor Development Training",
          "Fine Motor Functional Training",
          "Gait Training and Walking Rehabilitation",
          "Muscle Strengthening Exercises",
          "Postural Correction",
          "Functional Mobility Training",
          "Parent and Caregiver Education",
          "Home-Based Paediatric Physiotherapy"
        ]
      },
      {
        "heading": "Why Choose B.E.S.T?",
        "paragraphs": [
          "Helping children improve their movement, independence and participation in daily activities."
        ],
        "items": [
          "Individualized treatment plans",
          "Child-friendly rehabilitation approach",
          "Goal-oriented therapy",
          "Parent involvement and education",
          "Regular progress assessment",
          "Clinic and home visit facilities"
        ]
      }
    ],
    "faqs": [
      {
        "question": "When should a child receive physiotherapy?",
        "answer": "A child may benefit from assessment when developmental, motor or movement concerns are identified by parents, caregivers or healthcare professionals."
      },
      {
        "question": "Is paediatric physiotherapy different from adult physiotherapy?",
        "answer": "Yes. Paediatric physiotherapy considers a child's age, developmental stage, abilities and family-centered goals."
      },
      {
        "question": "Do you offer home-based paediatric physiotherapy?",
        "answer": "Yes. Families can enquire about home-visit paediatric physiotherapy in Raipur, subject to location and therapist availability."
      },
      {
        "question": "Can parents be involved in therapy?",
        "answer": "Yes. Parent and caregiver education is an important part of our paediatric rehabilitation approach."
      }
    ]
  },
  {
    "slug": "tkr-rehabilitation",
    "order": 8,
    "title": "Total Knee Replacement (TKR) Rehabilitation",
    "subtitle": "Supporting Your Recovery After Knee Replacement Surgery.",
    "seoTitle": "Knee Replacement Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Looking for physiotherapy after total knee replacement in Raipur? Enquire about post-operative rehabilitation and mobility support at B.E.S.T.",
    "image": "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Enquire About Knee Replacement Rehabilitation",
    "intro": [
      "Total Knee Replacement is a surgical procedure in which damaged joint surfaces are replaced with artificial components. Rehabilitation is an important part of the post-operative recovery process.",
      "B.E.S.T Physiotherapy and Rehabilitation Center provides physiotherapy and rehabilitation enquiry services for individuals recovering after total knee replacement surgery."
    ],
    "sections": [
      {
        "heading": "Understanding TKR Rehabilitation",
        "paragraphs": [
          "After knee replacement surgery, patients may experience stiffness, weakness, swelling and difficulty performing everyday movements.",
          "A structured rehabilitation programme, guided by the treating medical team, can help patients work towards improving mobility and functional independence."
        ],
        "items": []
      },
      {
        "heading": "Common Post-Surgery Challenges",
        "paragraphs": [],
        "items": [
          "Knee stiffness.",
          "Reduced muscle strength.",
          "Difficulty walking.",
          "Balance challenges.",
          "Difficulty climbing stairs.",
          "Limited knee movement."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may help with:"
        ],
        "items": [
          "Improving knee movement.",
          "Strengthening supporting muscles.",
          "Practising safe walking.",
          "Improving balance.",
          "Supporting functional activities.",
          "Gradually improving mobility."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Based on the surgeon's instructions and individual assessment, rehabilitation may involve:"
        ],
        "items": [
          "Post-operative movement assessment.",
          "Knee mobility exercises.",
          "Muscle strengthening.",
          "Walking and gait training.",
          "Balance exercises.",
          "Functional movement training."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When can physiotherapy begin after knee replacement?",
        "answer": "The timing is determined by the surgeon and medical team. Rehabilitation commonly begins early when the patient is medically stable and cleared for movement."
      },
      {
        "question": "How long does TKR rehabilitation take?",
        "answer": "Recovery varies depending on age, health, surgical factors and individual progress."
      },
      {
        "question": "Is home physiotherapy available after knee replacement?",
        "answer": "Contact B.E.S.T to enquire about home-visit availability in Raipur."
      }
    ]
  },
  {
    "slug": "hip-replacement-rehabilitation",
    "order": 9,
    "title": "Hip Replacement Rehabilitation",
    "subtitle": "Take Confident Steps Towards Better Mobility.",
    "seoTitle": "Hip Replacement Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Enquire about hip replacement rehabilitation in Raipur. Physiotherapy support for mobility, strength, balance and functional activities.",
    "image": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Hip Replacement Rehabilitation Enquiry",
    "intro": [
      "Hip replacement surgery is performed to replace a damaged hip joint with artificial components. Rehabilitation plays an important role in helping patients regain movement and improve their ability to perform everyday activities.",
      "B.E.S.T Physiotherapy and Rehabilitation Center offers physiotherapy and rehabilitation enquiry services for individuals recovering after hip replacement surgery."
    ],
    "sections": [
      {
        "heading": "Understanding Hip Replacement Rehabilitation",
        "paragraphs": [
          "Following surgery, individuals may experience muscle weakness, stiffness, walking difficulties and reduced physical confidence.",
          "A suitable rehabilitation programme helps address these challenges according to the patient's condition and surgical instructions."
        ],
        "items": []
      },
      {
        "heading": "Common Post-Surgery Challenges",
        "paragraphs": [],
        "items": [
          "Hip stiffness.",
          "Muscle weakness.",
          "Difficulty walking.",
          "Reduced balance.",
          "Difficulty sitting and standing.",
          "Challenges with everyday movement."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may support:"
        ],
        "items": [
          "Improving hip mobility.",
          "Strengthening surrounding muscles.",
          "Practising safe walking.",
          "Improving balance and coordination.",
          "Developing functional movement.",
          "Supporting daily activities."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Based on medical clearance and individual assessment:"
        ],
        "items": [
          "Mobility assessment.",
          "Strengthening exercises.",
          "Walking practice.",
          "Balance training.",
          "Functional movement training.",
          "Guidance regarding prescribed movement precautions."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Is physiotherapy important after hip replacement?",
        "answer": "Rehabilitation is an important part of recovery and can help improve mobility and functional ability."
      },
      {
        "question": "Can patients walk after hip replacement?",
        "answer": "Walking is generally reintroduced according to the surgeon's instructions and rehabilitation plan."
      },
      {
        "question": "Are movement precautions necessary?",
        "answer": "Yes. Some patients may have specific movement precautions depending on their surgery and surgical approach."
      }
    ]
  },
  {
    "slug": "acl-sports-injury-rehabilitation",
    "order": 10,
    "title": "ACL & Sports Injury Rehabilitation",
    "subtitle": "Get Back to Movement With the Right Rehabilitation Support.",
    "seoTitle": "ACL & Sports Injury Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Physiotherapy and rehabilitation support for ACL injuries and sports-related conditions in Raipur. Enquire at B.E.S.T Physiotherapy Center.",
    "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Enquire About Sports Injury Rehabilitation",
    "intro": [
      "Sports and physical activities can sometimes lead to injuries affecting muscles, ligaments, joints and other structures.",
      "An ACL injury is a common knee injury that can affect stability and movement. Appropriate rehabilitation plays an important role in recovery, whether treatment is surgical or non-surgical.",
      "B.E.S.T Physiotherapy and Rehabilitation Center provides physiotherapy and rehabilitation enquiry services for individuals experiencing sports injuries and ACL-related movement difficulties."
    ],
    "sections": [
      {
        "heading": "Understanding ACL Injuries",
        "paragraphs": [
          "The Anterior Cruciate Ligament (ACL) is one of the major ligaments that helps stabilize the knee joint.",
          "ACL injuries may occur during activities involving sudden direction changes, jumping, landing or twisting movements."
        ],
        "items": []
      },
      {
        "heading": "Common Symptoms",
        "paragraphs": [],
        "items": [
          "Knee pain.",
          "Swelling.",
          "Reduced knee movement.",
          "Feeling of knee instability.",
          "Difficulty walking or running.",
          "Difficulty returning to sports."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Rehabilitation may support:"
        ],
        "items": [
          "Improving knee mobility.",
          "Strengthening leg muscles.",
          "Improving balance and coordination.",
          "Developing movement control.",
          "Supporting functional recovery.",
          "Preparing for a gradual return to activities."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Depending on the injury and medical assessment:"
        ],
        "items": [
          "Movement assessment.",
          "Strengthening exercises.",
          "Balance and stability training.",
          "Functional movement exercises.",
          "Gait training.",
          "Progressive activity rehabilitation."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can ACL injuries be treated with physiotherapy?",
        "answer": "Some ACL injuries can be managed with structured rehabilitation, while others may require surgery. Treatment depends on injury severity and individual requirements."
      },
      {
        "question": "Is physiotherapy required after ACL surgery?",
        "answer": "Rehabilitation is an important part of post-operative recovery and should follow the surgeon's protocol."
      },
      {
        "question": "When can I return to sports?",
        "answer": "Return-to-sport decisions should be based on strength, stability, functional testing and medical clearance rather than a fixed timeline."
      }
    ]
  },
  {
    "slug": "fracture-rehabilitation",
    "order": 11,
    "title": "Fracture Rehabilitation",
    "subtitle": "Helping You Regain Strength and Movement After a Fracture.",
    "seoTitle": "Fracture Rehabilitation Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Physiotherapy support after fractures in Raipur. Enquire about rehabilitation for mobility, strength, flexibility and functional movement.",
    "image": "https://images.unsplash.com/photo-1551076805-e1869033fa41?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Fracture Rehabilitation Enquiry",
    "intro": [
      "A fracture can affect movement, strength and the ability to perform daily activities. After medical treatment and appropriate clearance, rehabilitation may help individuals gradually regain their physical abilities.",
      "B.E.S.T Physiotherapy and Rehabilitation Center offers physiotherapy and rehabilitation enquiry services for individuals recovering from fractures."
    ],
    "sections": [
      {
        "heading": "Understanding Fracture Rehabilitation",
        "paragraphs": [
          "A fracture refers to a break or crack in a bone. Depending on its location and severity, treatment may involve immobilization, casting or surgery.",
          "Following treatment, individuals may experience stiffness, weakness and reduced mobility."
        ],
        "items": []
      },
      {
        "heading": "Common Post-Fracture Challenges",
        "paragraphs": [],
        "items": [
          "Joint stiffness.",
          "Muscle weakness.",
          "Reduced flexibility.",
          "Difficulty walking or moving.",
          "Reduced strength in the affected area.",
          "Difficulty performing daily activities."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may support:"
        ],
        "items": [
          "Restoring joint mobility.",
          "Improving muscle strength.",
          "Improving flexibility.",
          "Developing balance and coordination.",
          "Regaining functional movement.",
          "Returning gradually to everyday activities."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Based on medical clearance, rehabilitation may involve:"
        ],
        "items": [
          "Movement assessment.",
          "Appropriate mobility exercises.",
          "Muscle strengthening.",
          "Flexibility training.",
          "Balance and coordination exercises.",
          "Functional movement practice."
        ]
      }
    ],
    "faqs": [
      {
        "question": "When should physiotherapy begin after a fracture?",
        "answer": "The timing depends on the type of fracture, healing progress and medical clearance."
      },
      {
        "question": "Can physiotherapy help with stiffness after a fracture?",
        "answer": "Appropriate exercises may help improve joint movement and flexibility."
      },
      {
        "question": "Is rehabilitation different for different fractures?",
        "answer": "Yes. Rehabilitation depends on the affected bone, treatment method and individual recovery."
      }
    ]
  },
  {
    "slug": "frozen-shoulder-treatment",
    "order": 12,
    "title": "Frozen Shoulder Treatment",
    "subtitle": "Restore Shoulder Movement and Improve Everyday Comfort.",
    "seoTitle": "Frozen Shoulder Physiotherapy in Raipur | B.E.S.T",
    "metaDescription": "Looking for frozen shoulder physiotherapy in Raipur? Enquire about treatment support for shoulder stiffness, restricted movement and discomfort.",
    "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Frozen Shoulder Physiotherapy",
    "intro": [
      "Frozen shoulder, also known as adhesive capsulitis, is a condition that causes pain and stiffness in the shoulder joint. It can make simple activities such as dressing, reaching overhead and moving the arm difficult.",
      "B.E.S.T Physiotherapy and Rehabilitation Center provides physiotherapy enquiry and rehabilitation support for individuals experiencing frozen shoulder."
    ],
    "sections": [
      {
        "heading": "Understanding Frozen Shoulder",
        "paragraphs": [
          "Frozen shoulder develops when the connective tissue surrounding the shoulder joint becomes thickened and tight, restricting movement.",
          "The condition may develop gradually and can affect everyday activities."
        ],
        "items": []
      },
      {
        "heading": "Common Symptoms",
        "paragraphs": [],
        "items": [
          "Shoulder pain.",
          "Restricted shoulder movement.",
          "Difficulty raising the arm.",
          "Difficulty reaching behind the back.",
          "Shoulder stiffness.",
          "Discomfort during everyday activities."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may help with:"
        ],
        "items": [
          "Improving shoulder mobility.",
          "Maintaining flexibility.",
          "Supporting functional arm movement.",
          "Improving muscle strength.",
          "Managing movement-related discomfort.",
          "Gradually improving daily activities."
        ]
      },
      {
        "heading": "Our Physiotherapy Approach",
        "paragraphs": [
          "Depending on the stage and severity of the condition:"
        ],
        "items": [
          "Shoulder movement assessment.",
          "Appropriate mobility exercises.",
          "Gentle stretching.",
          "Strengthening exercises when suitable.",
          "Functional movement training.",
          "Home exercise guidance."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can physiotherapy help with frozen shoulder?",
        "answer": "Physiotherapy may help improve shoulder mobility and function. The approach should be adjusted to the condition and pain levels."
      },
      {
        "question": "How long does frozen shoulder take to improve?",
        "answer": "Recovery varies. Some cases take several months or longer."
      },
      {
        "question": "Should I force my shoulder to move?",
        "answer": "No. Exercises should be appropriate to your condition. Forceful movements may aggravate symptoms."
      }
    ]
  },
  {
    "slug": "neurological-rehabilitation",
    "order": 13,
    "title": "Neurological Rehabilitation",
    "subtitle": "Supporting Better Movement Through Specialized Rehabilitation.",
    "seoTitle": "Neurological Physiotherapy & Rehabilitation in Raipur | B.E.S.T",
    "metaDescription": "Enquire about neurological rehabilitation in Raipur for movement, balance, coordination and functional mobility challenges.",
    "image": "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Enquire About Neurological Rehabilitation",
    "intro": [
      "Neurological conditions can affect the brain, spinal cord and nervous system, sometimes resulting in movement limitations, muscle weakness, balance difficulties and reduced coordination.",
      "B.E.S.T Physiotherapy and Rehabilitation Center offers physiotherapy and rehabilitation enquiry services for individuals experiencing neurological movement challenges."
    ],
    "sections": [
      {
        "heading": "Understanding Neurological Rehabilitation",
        "paragraphs": [
          "Neurological rehabilitation focuses on addressing physical and functional difficulties associated with conditions affecting the nervous system.",
          "Each individual's rehabilitation requirements depend on the underlying neurological condition and its effects on movement and daily activities."
        ],
        "items": []
      },
      {
        "heading": "Conditions That May Require Neurological Rehabilitation",
        "paragraphs": [],
        "items": [
          "Stroke.",
          "Paralysis.",
          "Parkinson's disease.",
          "Cerebral palsy.",
          "Spinal cord-related movement difficulties.",
          "Other neurological conditions affecting mobility."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Neurological physiotherapy may support:"
        ],
        "items": [
          "Improving muscle strength.",
          "Developing better balance.",
          "Improving coordination.",
          "Practising walking and mobility.",
          "Improving functional movement.",
          "Supporting everyday independence."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Based on professional assessment, rehabilitation may involve:"
        ],
        "items": [
          "Neurological movement assessment.",
          "Balance and coordination training.",
          "Therapeutic exercises.",
          "Functional mobility practice.",
          "Gait training.",
          "Individual rehabilitation planning."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Who needs neurological physiotherapy?",
        "answer": "Individuals experiencing movement, strength, balance or coordination difficulties due to neurological conditions may benefit from assessment."
      },
      {
        "question": "Can neurological rehabilitation help improve walking?",
        "answer": "Appropriate rehabilitation may help individuals improve walking ability and functional mobility, depending on their condition."
      },
      {
        "question": "Is neurological physiotherapy available at home?",
        "answer": "Contact our team to enquire about home-visit availability in Raipur."
      }
    ]
  },
  {
    "slug": "geriatric-physiotherapy",
    "order": 14,
    "title": "Geriatric Physiotherapy",
    "subtitle": "Supporting Healthy Movement and Independence in Older Adults.",
    "seoTitle": "Geriatric Physiotherapy for Elderly in Raipur | B.E.S.T",
    "metaDescription": "Physiotherapy support for senior citizens in Raipur. Enquire about mobility, balance, strength and rehabilitation services at B.E.S.T.",
    "image": "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Enquire About Geriatric Physiotherapy",
    "intro": [
      "As people age, changes in muscle strength, joint flexibility, balance and mobility can make everyday activities more challenging.",
      "Geriatric physiotherapy focuses on supporting older adults in maintaining physical function, improving movement and working towards greater independence.",
      "B.E.S.T Physiotherapy and Rehabilitation Center provides physiotherapy enquiry and rehabilitation support for elderly individuals in Raipur."
    ],
    "sections": [
      {
        "heading": "Understanding Geriatric Physiotherapy",
        "paragraphs": [
          "Geriatric physiotherapy is designed around the physical requirements of older adults.",
          "It may support individuals experiencing age-related mobility changes, joint problems, reduced strength and balance difficulties."
        ],
        "items": []
      },
      {
        "heading": "Common Conditions and Challenges",
        "paragraphs": [],
        "items": [
          "Age-related muscle weakness.",
          "Knee and joint pain.",
          "Balance difficulties.",
          "Walking difficulties.",
          "Reduced flexibility.",
          "Post-surgical rehabilitation needs.",
          "Reduced physical endurance."
        ]
      },
      {
        "heading": "How Physiotherapy Can Help",
        "paragraphs": [
          "Physiotherapy may support:"
        ],
        "items": [
          "Improving muscle strength.",
          "Maintaining joint flexibility.",
          "Improving balance and coordination.",
          "Supporting safe walking.",
          "Improving functional mobility.",
          "Maintaining independence in daily activities."
        ]
      },
      {
        "heading": "Our Rehabilitation Approach",
        "paragraphs": [
          "Depending on individual assessment:"
        ],
        "items": [
          "Physical movement assessment.",
          "Strengthening exercises.",
          "Balance training.",
          "Walking and mobility exercises.",
          "Flexibility exercises.",
          "Functional activity training."
        ]
      },
      {
        "heading": "Home Physiotherapy for Senior Citizens",
        "paragraphs": [
          "For elderly individuals who find travelling difficult, home-visit physiotherapy may be an appropriate option depending on service availability and assessment."
        ],
        "items": []
      }
    ],
    "faqs": [
      {
        "question": "Is physiotherapy beneficial for senior citizens?",
        "answer": "Physiotherapy may help older adults maintain strength, flexibility, balance and mobility."
      },
      {
        "question": "Can physiotherapy help reduce fall risks?",
        "answer": "Balance and strength training may help improve physical factors associated with fall risk."
      },
      {
        "question": "Can elderly patients receive physiotherapy at home?",
        "answer": "Contact B.E.S.T to enquire about home-visit services in your area."
      }
    ]
  },
  {
    "slug": "home-visit-physiotherapy",
    "order": 15,
    "title": "Home Visit Physiotherapy in Raipur",
    "subtitle": "Professional Physiotherapy Care at Your Doorstep.",
    "seoTitle": "Home Visit Physiotherapy in Raipur | B.E.S.T Physiotherapy",
    "metaDescription": "Looking for a home physiotherapist in Raipur? Enquire about professional physiotherapy home visits from B.E.S.T Physiotherapy and Rehabilitation Center.",
    "image": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80",
    "ctaLabel": "Book Home Physiotherapy",
    "intro": [
      "Travelling to a physiotherapy clinic can be difficult for elderly individuals, post-surgical patients and people experiencing mobility limitations.",
      "B.E.S.T Physiotherapy and Rehabilitation Center offers home-visit physiotherapy enquiry services for individuals who prefer rehabilitation support at home.",
      "Our aim is to make physiotherapy enquiries more accessible and convenient for patients and their families."
    ],
    "sections": [
      {
        "heading": "Who Can Enquire About Home Physiotherapy?",
        "paragraphs": [
          "Home physiotherapy may be suitable for individuals who:"
        ],
        "items": [
          "Have difficulty travelling to a clinic.",
          "Require post-surgical rehabilitation.",
          "Are recovering from a stroke.",
          "Experience mobility limitations.",
          "Require elderly rehabilitation support.",
          "Need physiotherapy for certain orthopedic conditions.",
          "Suitability is determined through appropriate professional assessment."
        ]
      },
      {
        "heading": "Home Physiotherapy Services",
        "paragraphs": [
          "Depending on therapist availability and individual requirements, you can enquire about:"
        ],
        "items": [
          "Stroke and paralysis rehabilitation.",
          "Neurological physiotherapy.",
          "Post-surgical rehabilitation.",
          "Knee and joint rehabilitation.",
          "Geriatric physiotherapy.",
          "Mobility and movement rehabilitation."
        ]
      },
      {
        "heading": "Benefits of Home Visit Physiotherapy",
        "paragraphs": [],
        "items": [
          "Convenience: Receive physiotherapy support without travelling to the clinic.",
          "Individual Attention: Discuss your requirements and rehabilitation goals with the physiotherapy team.",
          "Familiar Environment: Practise appropriate functional activities in your home environment.",
          "Family Involvement: Family members may participate in appropriate rehabilitation guidance."
        ]
      },
      {
        "heading": "How to Book a Home Visit",
        "paragraphs": [],
        "items": [
          "Step 1: Contact B.E.S.T Physiotherapy.",
          "Step 2: Share your condition and home location.",
          "Step 3: Discuss your preferred date and time.",
          "Step 4: Our team will review availability and contact you for confirmation."
        ]
      },
      {
        "heading": "Home Visit Service Areas",
        "paragraphs": [
          "Home-visit enquiries are invited from selected areas of Raipur, subject to availability.",
          "Suggested service areas to confirm before publishing:"
        ],
        "items": [
          "Devendra Nagar",
          "Shankar Nagar",
          "Saddu",
          "Telibandha",
          "Pandri",
          "Mowa",
          "Other areas of Raipur"
        ]
      }
    ],
    "faqs": [
      {
        "question": "How can I book home physiotherapy in Raipur?",
        "answer": "You can submit the home visit enquiry form or contact us directly by phone or WhatsApp."
      },
      {
        "question": "Which patients can request home physiotherapy?",
        "answer": "Patients with mobility difficulties, elderly individuals and those requiring suitable rehabilitation support may enquire."
      },
      {
        "question": "Do you provide home visits in all areas of Raipur?",
        "answer": "Home visits are subject to therapist availability and the service locations covered by B.E.S.T."
      },
      {
        "question": "How can I confirm my appointment?",
        "answer": "Submit your enquiry. Our team will contact you to discuss availability and confirm the appointment."
      }
    ]
  }
];

export function getServiceBySlug(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}

export function getAllServiceSlugs() {
  return servicePages.map((service) => service.slug);
}
