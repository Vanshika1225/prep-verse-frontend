import { Box, useTheme } from "@mui/material";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import CtaBannerSection from "./CtaBannerSection/CtaBannerSection";
import DashboardPreviewSection from "./DashboardPreviewSection/DashboardPreviewSection";
import FaqSection from "./FaqSection/FaqSection";
import FeaturesSection from "./FeaturesSection/FeaturesSection";
import HeroSection from "./HeroSection/HeroSection";
import HomeFooter from "./LandingFooter/LandingFooter";
import RoadmapsSection from "./RoadmapsSection/RoadmapsSection";
import TestimonialsSection from "./TestimonialsSection/TestimonialsSection";
import {
  FALLBACK_FAQS,
  FALLBACK_HERO_DASHBOARD,
  FALLBACK_PREVIEW,
  FALLBACK_ROADMAPS,
  FALLBACK_TESTIMONIALS,
} from "./constant";
import { pageWrapper } from "./style";
import type { HeroDashboardData } from "./types";

import Navbar from "@/layouts/Navbar/Navbar";
import { useGetJobsQuery } from "@/services/JobOpeningsApi";
import { useGetUpcomingContestsQuery } from "@/services/contestsApi";

const Home = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: contestsRes } = useGetUpcomingContestsQuery();

  const { data: jobsRes, isLoading: isLoadingJobs } = useGetJobsQuery({
    page: 1,
    limit: 3,
    search: "",
    location: "",
    experience: "",
    jobType: "",
    workMode: "",
    sort: "recent",
  });

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      handleScrollToSection(id);
    }
  }, [location.hash]);

  const handleGetStarted = () => {
    const isLoggedIn = Boolean(localStorage.getItem("token"));
    void navigate(isLoggedIn ? "/dashboard" : "/signup");
  };

  const heroDashboard: HeroDashboardData = {
    ...FALLBACK_HERO_DASHBOARD,
    contests: contestsRes?.contests?.length
      ? contestsRes.contests.map((contest) => ({
          _id: contest._id,
          title: contest.name,
          startTime: contest.startTime,
          durationLabel: `${contest.duration} mins`,
        }))
      : FALLBACK_HERO_DASHBOARD.contests,
  };

  const previewData = FALLBACK_PREVIEW;
  const roadmaps = FALLBACK_ROADMAPS;
  const testimonials = FALLBACK_TESTIMONIALS;
  const faqs = FALLBACK_FAQS;
  const jobs = jobsRes?.data?.jobs ?? [];

  return (
    <Box sx={pageWrapper(theme)}>
      <Navbar />

      <HeroSection
        heroDashboard={heroDashboard}
        isLoadingDashboard={false}
        onExploreFeatures={() => handleScrollToSection("features")}
        onGetStarted={handleGetStarted}
        onNavigate={(path) => void navigate(path)}
      />

      <FeaturesSection onNavigate={(path) => void navigate(path)} />

      <DashboardPreviewSection
        previewData={previewData}
        jobs={jobs}
        isLoadingPreview={false}
        isLoadingJobs={isLoadingJobs}
        onExploreDashboard={() => void navigate("/dashboard")}
        onNavigate={(path) => void navigate(path)}
      />

      <RoadmapsSection
        roadmaps={roadmaps}
        isLoading={false}
        onSelectRoadmap={() => void navigate(`/roadmap`)}
        onExploreAll={() => void navigate("/roadmap")}
      />

      <TestimonialsSection testimonials={testimonials} isLoading={false} />

      <FaqSection faqs={faqs} isLoading={false} />

      <CtaBannerSection onGetStarted={handleGetStarted} />

      <HomeFooter
        onNavigate={(path) => void navigate(path)}
        onScrollToSection={handleScrollToSection}
      />
    </Box>
  );
};

export default Home;
