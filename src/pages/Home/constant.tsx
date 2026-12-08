import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CodeIcon from "@mui/icons-material/Code";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MapIcon from "@mui/icons-material/Map";
import WorkIcon from "@mui/icons-material/Work";

import type {
  FaqItem,
  HeroDashboardData,
  LandingDashboardPreview,
  RoadmapItem,
  TestimonialItem,
} from "./types";

export const FALLBACK_HERO_DASHBOARD: HeroDashboardData = {
  userName: "Learner",
  streakDays: 6,
  kpis: [
    { label: "Problems Solved", value: "4", trend: "+1 this week" },
    { label: "Study Hours", value: "55h 30m", trend: "+47h this week" },
    { label: "Tasks Done", value: "16", trend: "+10 this week" },
    { label: "Roadmap", value: "30%", trend: "3/10 done" },
    { label: "Applications", value: "15", trend: "+3 this week" },
  ],
  todayTasks: [
    { id: "t1", title: "HTML", tag: "HTML", completed: false },
    { id: "t2", title: "TypeScript", tag: "TypeScript", completed: false },
    {
      id: "t3",
      title: "Redux Toolkit",
      tag: "Redux Toolkit",
      completed: false,
    },
  ],
  totalTodayTasks: 25,
  disciplineScore: 94,
  disciplinePercentileText: "Top 5% disciplined",
  disciplineTrend: "+60 pts vs last week",
  weeklyHeatmap: [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 2, 0, 0, 0, 0, 0],
    [2, 0, 2, 3, 3, 3, 0],
    [0, 0, 0, 0, 0, 0, 0],
  ],
  patterns: [
    { name: "Array", solved: 1, total: 1673 },
    { name: "String", solved: 0, total: 699 },
    { name: "Hash Table", solved: 0, total: 611 },
    { name: "Dynamic Programming", solved: 0, total: 530 },
  ],
  contests: [
    {
      _id: "weekly-contest-531",
      title: "Weekly Contest 531",
      startTime: "6 Dec, 8:00 am",
      durationLabel: "5400 mins",
    },
  ],
};

export const FALLBACK_PREVIEW: LandingDashboardPreview = {
  weakTopics: [
    { topic: "Dynamic Programming", accuracy: 45 },
    { topic: "Graph", accuracy: 58 },
    { topic: "Binary Tree", accuracy: 62 },
    { topic: "Greedy", accuracy: 68 },
  ],
  problemsSolved: 520,
  problemsTrendLabel: "+18% vs last month",
  sparklinePoints: [30, 42, 38, 55, 62, 58, 76, 88],
  difficultySplit: { easyPercent: 45, mediumPercent: 40, hardPercent: 15 },
  studyHours: "18h 45m",
  studyHoursTrend: "+2h vs last week",
  consistencyPercent: 82,
  consistencyTrend: "+5% vs last week",
  contestsCount: 6,
  contestsTrend: "+2 vs last month",
  currentStreakDays: 12,
  plannerTasks: [
    { id: "1", title: "HTML Fundamentals", tag: "HTML", completed: true },
    {
      id: "2",
      title: "TypeScript Generics",
      tag: "TypeScript",
      completed: false,
    },
    {
      id: "3",
      title: "Redux Toolkit Query",
      tag: "Redux Toolkit",
      completed: false,
    },
  ],
};

export const FALLBACK_ROADMAPS: RoadmapItem[] = [
  {
    _id: "frontend",
    title: "Frontend Developer",
    modulesCount: 12,
    topicsCount: 48,
    level: "Beginner to Advanced",
    progressPercent: 65,
    slug: "frontend-developer",
  },
  {
    _id: "backend",
    title: "Backend Developer",
    modulesCount: 14,
    topicsCount: 52,
    level: "Beginner to Advanced",
    progressPercent: 48,
    slug: "backend-developer",
  },
  {
    _id: "dsa-cp",
    title: "DSA + CP",
    modulesCount: 10,
    topicsCount: 60,
    level: "Beginner to Advanced",
    progressPercent: 72,
    slug: "dsa-cp",
  },
  {
    _id: "system-design",
    title: "System Design",
    modulesCount: 8,
    topicsCount: 24,
    level: "Intermediate to Advanced",
    progressPercent: 40,
    slug: "system-design",
  },
  {
    _id: "react-prep",
    title: "React Interview Prep",
    modulesCount: 6,
    topicsCount: 28,
    level: "Intermediate",
    progressPercent: 55,
    slug: "react-interview-prep",
  },
];

export const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    _id: "t1",
    quote:
      "PrepVerse helped me stay consistent and structure my daily DSA and interview prep.",
    name: "Ananya Sharma",
    role: "Software Engineer",
  },
  {
    _id: "t2",
    quote:
      "The roadmaps are well-structured and pattern-wise practice makes revision effortless.",
    name: "Rohit Verma",
    role: "Full Stack Developer",
  },
  {
    _id: "t3",
    quote:
      "The mock tests and analytics really helped me identify weak topics and improve speed.",
    name: "Sneha Iyer",
    role: "Backend Engineer",
  },
  {
    _id: "t4",
    quote:
      "Tracking job applications alongside study plans kept everything organized in one place.",
    name: "Karthik Reddy",
    role: "SDE",
  },
];

export const FALLBACK_FAQS: FaqItem[] = [
  {
    _id: "f1",
    question: "Is PrepVerse free to use?",
    answer:
      "Yes, you can start practicing DSA problems, following structured roadmaps, and tracking job applications right away.",
  },
  {
    _id: "f2",
    question: "How are the roadmaps structured?",
    answer:
      "Each roadmap is divided into progressive modules and topics with curated problems and progress tracking.",
  },
  {
    _id: "f3",
    question: "Can I track my job applications?",
    answer:
      "Yes! Browse openings in Job Openings and automatically track applied roles inside your Job Tracker.",
  },
  {
    _id: "f4",
    question: "Is PrepVerse suitable for beginners?",
    answer:
      "Yes, roadmaps and pattern-wise DSA sheets start from core fundamentals and gradually scale to advanced interview topics.",
  },
  {
    _id: "f5",
    question: "Do you conduct contests?",
    answer:
      "Yes, live weekly contests and timed mock tests help you build speed under interview conditions.",
  },
];

export const FEATURE_ITEMS = [
  {
    title: "DSA Practice",
    description:
      "Practice by topic, pattern, or company. Get better with every problem.",
    route: "/practice/patterns",
    icon: <CodeIcon />,
  },
  // {
  //   title: "Contests & Mock Tests",
  //   description:
  //     "Compete, analyze and improve with real-time contests and mocks.",
  //   route: "/practice/contests",
  //   icon: <EmojiEventsIcon />,
  // },
  {
    title: "Job Tracker",
    description:
      "Track applications, prepare for interviews and land your dream job.",
    route: "/job-tracker",
    icon: <WorkIcon />,
  },
  {
    title: "Study Planner",
    description:
      "AI-powered study plans that adapt to your goals and schedule.",
    route: "/study-planner",
    icon: <CalendarTodayIcon />,
  },
  // {
  //   title: "Analytics & Insights",
  //   description:
  //     "Detailed analytics to measure progress and boost consistency.",
  //   route: "/analytics",
  //   icon: <InsightsIcon />,
  // },
  // {
  //   title: "Resume Builder",
  //   description:
  //     "Create ATS-friendly resumes that get you more interviews.",
  //   route: "/resume-builder",
  //   icon: <DescriptionIcon />,
  // },
];

export const HERO_PILLARS = [
  {
    title: "DSA Practice",
    subtitle: "Structured & Smart",
    route: "/practice/patterns",
    icon: <CodeIcon fontSize="small" />,
  },
  {
    title: "Job Tracking",
    subtitle: "Apply & Ace Interviews",
    route: "/job-openings",
    icon: <WorkIcon fontSize="small" />,
  },
  {
    title: "Study Planner",
    subtitle: "Plan, Track & Improve",
    route: "/study-planner",
    icon: <CalendarTodayIcon fontSize="small" />,
  },
  // {
  //   title: "Resume Builder",
  //   subtitle: "ATS Friendly",
  //   route: "/resume-builder",
  //   icon: <DescriptionIcon fontSize="small" />,
  // },
];

export const SIDEBAR_NAV = [
  {
    label: "Dashboard",
    route: "/dashboard",
    icon: <DashboardIcon fontSize="small" />,
    active: true,
  },
  {
    label: "DSA Practice",
    route: "/practice/patterns",
    icon: <CodeIcon fontSize="small" />,
    active: false,
  },
  {
    label: "Roadmap",
    route: "/roadmap",
    icon: <MapIcon fontSize="small" />,
    active: false,
  },
  {
    label: "Study Planner",
    route: "/study-planner",
    icon: <CalendarTodayIcon fontSize="small" />,
    active: false,
  },
  {
    label: "Job Openings",
    route: "/job-openings",
    icon: <WorkIcon fontSize="small" />,
    active: false,
  },
];

export const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
