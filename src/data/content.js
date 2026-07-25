// This file holds all the text content for the website.
// Keeping content separate from components makes the site easy to edit and maintain.

export const schoolInfo = {
  name: "Excellence International School",
  tagline: "Nurturing Minds, Building Futures",
  phone: "+91 98765 43210",
  email: "info@excellenceinternationalschool.com",
  address: "123 Education Lane, Aligarh, Uttar Pradesh, India",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  title: "Excellence International School",
  subtitle: "Where Every Child's Potential Meets World-Class Education",
  ctaText: "Explore Admissions",
  ctaHref: "#admissions",
};

export const aboutContent = {
  heading: "About Our School",
  description:
    "Excellence International School has been committed to providing holistic, world-class education for over two decades. We blend academic rigor with character building, creativity, and critical thinking, preparing students to thrive in a rapidly changing world.",
  stats: [
    { number: "20+", label: "Years of Excellence" },
    { number: "2000+", label: "Students" },
    { number: "100+", label: "Expert Faculty" },
    { number: "50+", label: "Awards Won" },
  ],
};

export const academicsContent = {
  heading: "Academic Programs",
  programs: [
    {
      title: "Primary School",
      description:
        "A nurturing foundation focused on curiosity, creativity, and core learning skills for young learners.",
      icon: "book-open",
    },
    {
      title: "Middle School",
      description:
        "A balanced curriculum building strong academic fundamentals alongside co-curricular growth.",
      icon: "layers",
    },
    {
      title: "Senior School",
      description:
        "Advanced, career-oriented streams with dedicated mentorship for board exams and beyond.",
      icon: "graduation-cap",
    },
    {
      title: "Sports & Activities",
      description:
        "State-of-the-art facilities encouraging physical fitness, teamwork, and leadership skills.",
      icon: "trophy",
    },
  ],
};

export const galleryImages = [
  { id: 1, alt: "School campus building" },
  { id: 2, alt: "Students in classroom" },
  { id: 3, alt: "Science laboratory" },
  { id: 4, alt: "Sports ground activities" },
  { id: 5, alt: "Library reading area" },
  { id: 6, alt: "Annual day celebration" },
];

export const testimonials = [
  {
    name: "Anita Sharma",
    role: "Parent",
    quote:
      "The school has truly shaped my child's confidence and love for learning. The faculty is caring and highly professional.",
  },
  {
    name: "Rohan Verma",
    role: "Alumnus",
    quote:
      "My years here gave me not just academic knowledge but life skills that I still use today.",
  },
  {
    name: "Priya Singh",
    role: "Parent",
    quote:
      "A perfect blend of discipline and creativity. My daughter looks forward to school every single day.",
  },
];

export const admissionsContent = {
  heading: "Admissions Open",
  description:
    "Join a community dedicated to excellence. Admissions for the upcoming academic year are now open for all grades.",
  steps: [
    "Submit the online inquiry form",
    "Attend a campus tour and orientation",
    "Complete the entrance assessment",
    "Receive your admission confirmation",
  ],
};

export const footerContent = {
  about:
    "Excellence International School is dedicated to shaping confident, capable, and compassionate global citizens.",
  quickLinks: navLinks,
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};