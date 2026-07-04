import { MapPin, Briefcase, DollarSign, Clock, Building2, Globe } from "lucide-react";

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  salary: string;
  description: string;
  requirements: string[];
  postedAt: string;
  logoColor: string;
  tags: string[];
}

export const jobs: Job[] = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechFlow Solutions",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $150k",
    description: "We are looking for a passionate Frontend Developer to join our team. You will be building modern web applications using React and TypeScript.",
    requirements: [
      "3+ years of experience with React",
      "Strong understanding of TypeScript",
      "Experience with Tailwind CSS",
      "Knowledge of modern frontend build tools"
    ],
    postedAt: "2 days ago",
    logoColor: "bg-blue-500",
    tags: ["React", "TypeScript", "Remote"]
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Creative Studio",
    location: "New York, NY",
    type: "Full-time",
    salary: "$100k - $130k",
    description: "Join our award-winning design team. We are looking for someone who loves creating beautiful and functional user interfaces.",
    requirements: [
      "Portfolio demonstrating strong UI/UX skills",
      "Proficiency in Figma",
      "Experience with design systems",
      "Good communication skills"
    ],
    postedAt: "1 day ago",
    logoColor: "bg-purple-500",
    tags: ["Figma", "UI/UX", "Design"]
  },
  {
    id: 3,
    title: "Marketing Intern",
    company: "Growth Rocket",
    location: "Austin, TX",
    type: "Internship",
    salary: "$25/hr",
    description: "Great opportunity for fresh graduates to learn from the best in the industry. You will assist with social media campaigns and content creation.",
    requirements: [
      "Currently pursuing or recently graduated in Marketing",
      "Strong writing skills",
      "Familiarity with social media platforms",
      "Creative mindset"
    ],
    postedAt: "4 hours ago",
    logoColor: "bg-orange-500",
    tags: ["Marketing", "Social Media", "Entry Level"]
  },
  {
    id: 4,
    title: "Backend Engineer",
    company: "DataSystems Inc.",
    location: "Remote",
    type: "Contract",
    salary: "$80 - $100/hr",
    description: "We need a backend expert to help scale our Node.js infrastructure. This is a 6-month contract with possibility of extension.",
    requirements: [
      "5+ years of Node.js experience",
      "Experience with MongoDB and Redis",
      "Knowledge of microservices architecture",
      "Cloud deployment experience (AWS)"
    ],
    postedAt: "1 week ago",
    logoColor: "bg-green-600",
    tags: ["Node.js", "Backend", "AWS"]
  },
  {
    id: 5,
    title: "Customer Success Manager",
    company: "CloudNine",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$90k - $110k",
    description: "Help our customers get the most out of our platform. You will be the main point of contact for our enterprise clients.",
    requirements: [
      "Previous experience in Customer Success or Account Management",
      "Strong problem-solving skills",
      "Excellent verbal and written communication",
      "Tech-savvy"
    ],
    postedAt: "3 days ago",
    logoColor: "bg-pink-500",
    tags: ["SaaS", "Customer Success", "Sales"]
  },
  {
    id: 6,
    title: "Junior Web Developer",
    company: "Local Agency",
    location: "Seattle, WA",
    type: "Part-time",
    salary: "$30 - $40/hr",
    description: "Perfect for students or freelancers. Help us maintain and update client websites.",
    requirements: [
      "Basic knowledge of HTML, CSS, JavaScript",
      "Familiarity with WordPress is a plus",
      "Reliable and detail-oriented",
      "Ability to meet deadlines"
    ],
    postedAt: "5 days ago",
    logoColor: "bg-yellow-500",
    tags: ["Web Development", "HTML/CSS", "Junior"]
  }
];
