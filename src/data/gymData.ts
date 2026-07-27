import heroBg from '../assets/images/hero_gym_bg_1785151290051.jpg';
import strengthImg from '../assets/images/strength_zone_1785151304390.jpg';
import trainerImg from '../assets/images/personal_trainer_1785151316660.jpg';
import cardioImg from '../assets/images/cardio_functional_1785151331038.jpg';

import { FacilityItem, FAQItem, GoogleReview, OperatingHours, ProgramItem } from '../types';

export const BUSINESS_INFO = {
  name: "Gauhars Gym & Fitness Centre",
  address: "No. 32, Kamraj Nagar Rd, opposite Chawl, next to ICICI ATM, Nalanda Nagar, Ghatkopar East, Mumbai, Maharashtra 400077",
  locationShort: "Ghatkopar East, Mumbai",
  phone: "97023 21354",
  phoneFormatted: "+91 97023 21354",
  whatsappNumber: "919702321354",
  googleRating: 4.8,
  googleReviewCount: 233,
  googleMapsUrl: "https://maps.app.goo.gl/BzdS6LdDWwPMjFjQ6?g_st=aw",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.218512398457!2d72.90924!3d19.0872!2m3!1f00!2f00!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c62ee27e2b1d%3A0x8e8bf723cf200e60!2sGauhars%20Gym%20%26%20Fitness%20Centre!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

export const IMAGES = {
  hero: heroBg,
  strength: strengthImg,
  trainer: trainerImg,
  cardio: cardioImg,
};

export const OPERATING_HOURS: OperatingHours[] = [
  { day: "Monday", time: "5:00 AM – 11:55 PM", isOpen: true },
  { day: "Tuesday", time: "5:00 AM – 11:55 PM", isOpen: true },
  { day: "Wednesday", time: "5:00 AM – 11:55 PM", isOpen: true },
  { day: "Thursday", time: "5:00 AM – 11:55 PM", isOpen: true },
  { day: "Friday", time: "5:00 AM – 11:55 PM", isOpen: true },
  { day: "Saturday", time: "5:00 AM – 11:55 PM", isOpen: true },
  { day: "Sunday", time: "Closed", isOpen: false },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "strength-training",
    name: "Strength & Powerlifting",
    category: "Muscle & Power",
    description: "Progressive overload programming with heavy squat racks, bench presses, and deadlift platforms built for serious strength development.",
    highlights: ["Heavy-duty barbells & plates", "Power racks & Olympic benches", "Progressive strength tracking"],
    image: strengthImg,
    badge: "POPULAR"
  },
  {
    id: "personal-training",
    name: "Personal Training",
    category: "1-on-1 Coaching",
    description: "Tailored 1-on-1 coaching focusing on form correction, custom workout split, progressive resistance, and fat-loss or muscle-building strategies.",
    highlights: ["Dedicated fitness coach", "Custom workout & form instruction", "Goal & body stat tracking"],
    image: trainerImg,
    badge: "FEATURED"
  },
  {
    id: "weight-training",
    name: "Hypertrophy & Weight Training",
    category: "Body Transformation",
    description: "Comprehensive dumbbell dumbbell racks up to heavy weights, cables, lat pull-downs, leg presses, and biomechanically aligned machines.",
    highlights: ["Full dumbbell range", "Cable crossover stations", "Isolated machine movements"],
    image: strengthImg,
  },
  {
    id: "cardio-endurance",
    name: "Cardio & Stamina Zone",
    category: "Fat Loss & Endurance",
    description: "High-grade treadmills, stationary bikes, spin cycles, and elliptical trainers to elevate your cardiovascular health and burn calories.",
    highlights: ["Motorized treadmills", "Heart-rate guided training", "Endurance & stamina building"],
    image: cardioImg,
  },
  {
    id: "functional-fitness",
    name: "Functional Training",
    category: "Agility & Core",
    description: "Turf area equipped with kettlebells, battle ropes, medicine balls, plyometric boxes, and agility tools for total body movement.",
    highlights: ["Full kettlebell rack", "Battle rope conditioning", "Core stability & mobility"],
    image: cardioImg,
  }
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "fac-1",
    title: "Heavy Strength & Powerlifting Zone",
    category: "strength",
    description: "Equipped with power racks, Olympic barbells, bumper plates, and sturdy bench presses designed for intense heavy lifting.",
    image: strengthImg
  },
  {
    id: "fac-2",
    title: "Complete Free Weight & Dumbbell Station",
    category: "strength",
    description: "Precision steel and rubber dumbbells across all weight brackets with heavy-duty adjustable incline/decline benches.",
    image: strengthImg
  },
  {
    id: "fac-3",
    title: "High-Tech Cardio Floor",
    category: "cardio",
    description: "Modern commercial treadmills, cross-trainers, and spin bikes with digital tracking for stamina and fat-burning workouts.",
    image: cardioImg
  },
  {
    id: "fac-4",
    title: "Functional & Turf Movement Area",
    category: "functional",
    description: "Open floor space equipped for kettlebell workouts, battle ropes, core conditioning, stretching, and plyometrics.",
    image: cardioImg
  },
  {
    id: "fac-5",
    title: "Dedicated Coaching & Assessment Spot",
    category: "floor",
    description: "Clean, supportive environment where personal trainers guide members with zero judgment and maximum focus.",
    image: trainerImg
  },
  {
    id: "fac-6",
    title: "Main Gym Training Floor",
    category: "floor",
    description: "Spacious, well-ventilated training area with motivational dark aesthetic and energetic ambient lighting.",
    image: heroBg
  }
];

export const REVIEWS: GoogleReview[] = [
  {
    id: "rev-1",
    author: "Rahul Sharma",
    rating: 5,
    timeAgo: "2 weeks ago",
    comment: "Best gym in Ghatkopar East! The atmosphere is energetic and trainers are very helpful. Machines are well maintained and the timings (5 AM to midnight) fit my work schedule perfectly.",
    initials: "RS"
  },
  {
    id: "rev-2",
    author: "Amit Patel",
    rating: 5,
    timeAgo: "1 month ago",
    comment: "Gauhars Gym has everything you need for serious strength training. Heavy dumbbells, solid squat racks, and great crowd. Highly recommended in Nalanda Nagar area.",
    initials: "AP"
  },
  {
    id: "rev-3",
    author: "Pooja Verma",
    rating: 5,
    timeAgo: "2 months ago",
    comment: "Very safe and welcoming environment for women as well. Personal training here actually yields real results. The trainers focus a lot on posture and correct technique.",
    initials: "PV"
  },
  {
    id: "rev-4",
    author: "Karan Gupta",
    rating: 5,
    timeAgo: "3 months ago",
    comment: "4.8 star rating is 100% deserved! Location near ICICI ATM on Kamraj Nagar Rd is super convenient. Clean equipment, great vibes, and friendly staff.",
    initials: "KG"
  },
  {
    id: "rev-5",
    author: "Siddhesh Mane",
    rating: 5,
    timeAgo: "4 months ago",
    comment: "Consistent results! Joined 6 months ago for weight loss and muscle building. The gym opens early at 5 AM so I can finish workout before office hours.",
    initials: "SM"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What are the operating hours for Gauhars Gym?",
    answer: "We are open Monday to Saturday from 5:00 AM to 11:55 PM continuously. We remain closed on Sundays to allow equipment maintenance and deep cleaning.",
    category: "timings"
  },
  {
    question: "Where is Gauhars Gym & Fitness Centre located in Mumbai?",
    answer: "We are located at No. 32, Kamraj Nagar Rd, opposite Chawl, next to ICICI ATM, Nalanda Nagar, Ghatkopar East, Mumbai 400077.",
    category: "location"
  },
  {
    question: "Do you offer a free trial session before joining?",
    answer: "Yes! We welcome prospective members to visit our gym in Ghatkopar East, take a tour of our strength & cardio floor, and consult with our trainers before enrolling.",
    category: "membership"
  },
  {
    question: "Is Personal Training available at Gauhars Gym?",
    answer: "Yes, we offer specialized 1-on-1 Personal Training with certified coaches who design custom workout splits, progressive overload plans, and fat-loss or muscle-building strategies tailored to your body type.",
    category: "training"
  },
  {
    question: "Are there membership plans for students or long-term commitments?",
    answer: "Yes! We offer flexible Monthly, Quarterly, Half-Yearly, and Annual membership plans. Enquire via our WhatsApp button or modal for current festive and student package offers.",
    category: "membership"
  }
];
