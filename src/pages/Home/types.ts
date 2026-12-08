import type { JobItem } from "@/pages/JobOpenings/types";

export interface UpcomingContestItem {
  _id: string;
  title: string;
  startTime: string;
  durationLabel: string;
}

export interface WeakTopicItem {
  topic: string;
  accuracy: number;
}

export interface PlannerPreviewTask {
  id: string;
  title: string;
  tag: string;
  completed: boolean;
}

export interface HeroKpiItem {
  label: string;
  value: string;
  trend: string;
}

export interface PatternPreviewItem {
  name: string;
  solved: number;
  total: number;
}

export interface HeroDashboardData {
  userName: string;
  streakDays: number;
  kpis: HeroKpiItem[];
  todayTasks: PlannerPreviewTask[];
  totalTodayTasks: number;
  disciplineScore: number;
  disciplinePercentileText: string;
  disciplineTrend: string;
  weeklyHeatmap: number[][];
  patterns: PatternPreviewItem[];
  contests: UpcomingContestItem[];
}

export interface LandingDashboardPreview {
  weakTopics: WeakTopicItem[];
  problemsSolved: number;
  problemsTrendLabel: string;
  sparklinePoints: number[];
  difficultySplit: {
    easyPercent: number;
    mediumPercent: number;
    hardPercent: number;
  };
  studyHours: string;
  studyHoursTrend: string;
  consistencyPercent: number;
  consistencyTrend: string;
  contestsCount: number;
  contestsTrend: string;
  currentStreakDays: number;
  plannerTasks: PlannerPreviewTask[];
}

export interface RoadmapItem {
  _id: string;
  title: string;
  modulesCount: number;
  topicsCount: number;
  level: string;
  progressPercent: number;
  slug: string;
}

export interface TestimonialItem {
  _id: string;
  quote: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface FaqItem {
  _id: string;
  question: string;
  answer: string;
}

export interface HeroSectionProps {
  heroDashboard: HeroDashboardData;
  isLoadingDashboard: boolean;
  onExploreFeatures: () => void;
  onGetStarted: () => void;
  onNavigate: (path: string) => void;
}

export interface FeaturesSectionProps {
  onNavigate: (path: string) => void;
}

export interface DashboardPreviewSectionProps {
  previewData: LandingDashboardPreview;
  jobs: JobItem[];
  isLoadingPreview: boolean;
  isLoadingJobs: boolean;
  onExploreDashboard: () => void;
  onNavigate: (path: string) => void;
}

export interface RoadmapsSectionProps {
  roadmaps: RoadmapItem[];
  isLoading: boolean;
  onSelectRoadmap: (roadmap: RoadmapItem) => void;
  onExploreAll: () => void;
}

export interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  isLoading: boolean;
}

export interface FaqSectionProps {
  faqs: FaqItem[];
  isLoading: boolean;
}

export interface CtaBannerSectionProps {
  onGetStarted: () => void;
}

export interface LandingFooterProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export type ShowcaseTabKey =
  | "analytics"
  | "roadmaps"
  | "planner"
  | "jobTracker";
