import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
// import InsightsIcon from "@mui/icons-material/Insights";
import MapIcon from "@mui/icons-material/Map";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import WorkIcon from "@mui/icons-material/Work";
import {
  Box,
  Button,
  Checkbox,
  Container,
  LinearProgress,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";

import {
  flexColumn,
  flexSpacebetween,
  innerMetricCard,
  linearProgressStyle,
  primaryContainedBtn,
  showcaseGrid,
  showcasePanel,
  showcaseTabBtn,
  showcaseTabStrip,
  taskTagStyle,
  tintedSection,
} from "../style";
import type { DashboardPreviewSectionProps, ShowcaseTabKey } from "../types";

const CHECKLIST_POINTS = [
  "Track your study hours",
  "Analyze weak topics",
  "Monitor progress over time",
  "Stay consistent with streaks",
];

const DashboardPreviewSection = ({
  previewData,
  jobs,
  isLoadingPreview,
  isLoadingJobs,
  onExploreDashboard,
  onNavigate,
}: DashboardPreviewSectionProps) => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState<ShowcaseTabKey>("roadmaps");
  const [plannerState, setPlannerState] = useState(() => ({
    source: previewData.plannerTasks,
    tasks: previewData.plannerTasks,
  }));

  if (plannerState.source !== previewData.plannerTasks) {
    setPlannerState({
      source: previewData.plannerTasks,
      tasks: previewData.plannerTasks,
    });
  }

  const plannerTasks = plannerState.tasks;

  const handleToggleTask = (taskId: string) => {
    setPlannerState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    }));
  };

  const completedTasksCount = plannerTasks.filter((t) => t.completed).length;

  return (
    <Box component="section" sx={tintedSection(theme)}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Box sx={showcaseGrid}>
          <Box sx={flexColumn}>
            <Typography
              variant="body-medium"
              sx={{ color: theme.palette.primary.main }}
            >
              Powerful Dashboard
            </Typography>
            <Typography variant="h4-medium" sx={{ mt: 1, mb: 2 }}>
              Track. Analyze. Improve. Repeat.
            </Typography>
            <Typography
              variant="body-medium"
              sx={{ color: theme.palette.black.secondary, mb: 3 }}
            >
              Real-time insights to understand your strengths, identify
              weaknesses and stay ahead of your goals.
            </Typography>

            <Box
              sx={{
                ...flexColumn,
                gap: 1.5,
                mb: 3.5,
              }}
            >
              {CHECKLIST_POINTS.map((point) => (
                <Box
                  key={point}
                  sx={{ display: "flex", alignItems: "center", gap: 1.25 }}
                >
                  <Typography
                    component="span"
                    aria-hidden="true"
                    sx={{
                      color: theme.palette.primary.main,
                      fontSize: 18,
                      lineHeight: 1,
                    }}
                  >
                    ✓
                  </Typography>
                  <Typography
                    variant="body-medium"
                    sx={{ color: theme.palette.appText.main }}
                  >
                    {point}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Button
              sx={primaryContainedBtn(theme)}
              endIcon={<ArrowForwardIcon />}
              onClick={onExploreDashboard}
            >
              <Typography variant="body-medium">Explore Dashboard</Typography>
            </Button>
          </Box>

          <Box sx={showcasePanel(theme)}>
            <Box
              sx={{
                ...showcaseTabStrip(theme),
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {[
                  // { key: "analytics", label: "Analytics", icon: <InsightsIcon fontSize="small" /> },
                  {
                    key: "roadmaps",
                    label: "Roadmaps",
                    icon: <MapIcon fontSize="small" />,
                  },
                  {
                    key: "planner",
                    label: "Planner",
                    icon: <CalendarTodayIcon fontSize="small" />,
                  },
                  {
                    key: "jobTracker",
                    label: "Job Tracker",
                    icon: <WorkIcon fontSize="small" />,
                  },
                ].map((tab) => (
                  <Button
                    key={tab.key}
                    startIcon={tab.icon}
                    sx={showcaseTabBtn(theme, activeTab === tab.key)}
                    onClick={() => setActiveTab(tab.key as ShowcaseTabKey)}
                  >
                    <Typography variant="body1-medium">{tab.label}</Typography>
                  </Button>
                ))}
              </Box>
            </Box>

            {isLoadingPreview ? (
              <Skeleton variant="rounded" height={280} />
            ) : (
              <>
                {activeTab === "roadmaps" && (
                  <Box sx={{ ...flexColumn, gap: 2 }}>
                    {[
                      {
                        name: "Frontend Developer",
                        progress: 65,
                        topics: "38/58 topics",
                      },
                      {
                        name: "DSA + Pattern Mastery",
                        progress: 72,
                        topics: "43/60 topics",
                      },
                      {
                        name: "System Design Fundamentals",
                        progress: 45,
                        topics: "11/24 topics",
                      },
                    ].map((track) => (
                      <Box key={track.name} sx={innerMetricCard(theme)}>
                        <Box
                          sx={{
                            ...flexSpacebetween,
                            mb: 1,
                          }}
                        >
                          <Typography
                            variant="body1-bold"
                            sx={{ color: theme.palette.black.main }}
                          >
                            {track.name}
                          </Typography>
                          <Typography
                            variant="body-medium"
                            sx={{ color: theme.palette.primary.main }}
                          >
                            {track.topics} ({track.progress}%)
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={track.progress}
                          sx={linearProgressStyle}
                        />
                      </Box>
                    ))}
                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                      <Button
                        size="small"
                        endIcon={<ArrowForwardIcon />}
                        onClick={() => onNavigate("/roadmap")}
                      >
                        <Typography variant="body-medium">
                          Open Roadmaps
                        </Typography>
                      </Button>
                    </Box>
                  </Box>
                )}

                {activeTab === "planner" && (
                  <Box sx={{ ...flexColumn, gap: 1.5 }}>
                    <Box
                      sx={{
                        ...flexSpacebetween,
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="body-medium">
                        Today's Plan (Interactive Preview)
                      </Typography>
                      <Typography
                        variant="body-medium"
                        sx={{ color: theme.palette.primary.main }}
                      >
                        {completedTasksCount}/{plannerTasks.length} completed
                      </Typography>
                    </Box>
                    {plannerTasks.map((task) => (
                      <Box
                        key={task.id}
                        sx={{
                          ...innerMetricCard(theme),
                          ...flexSpacebetween,
                          alignItems: "center",
                          py: 1,
                          cursor: "pointer",
                        }}
                        onClick={() => handleToggleTask(task.id)}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <Checkbox
                            checked={task.completed}
                            size="small"
                            sx={{ color: theme.palette.primary.main }}
                          />
                          <Typography
                            variant="body-medium"
                            sx={{
                              color: task.completed
                                ? theme.palette.black.secondary
                                : theme.palette.black.main,
                              textDecoration: task.completed
                                ? "line-through"
                                : "none",
                            }}
                          >
                            {task.title}
                          </Typography>
                        </Box>
                        <Typography variant="body-medium" sx={taskTagStyle}>
                          {task.tag}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}

                {activeTab === "jobTracker" && (
                  <Box sx={{ ...flexColumn, gap: 1.5 }}>
                    <Box
                      sx={{
                        ...flexSpacebetween,
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="body-medium">
                        Live Job Openings Preview
                      </Typography>
                      <Button
                        size="small"
                        endIcon={<OpenInNewIcon fontSize="small" />}
                        onClick={() => onNavigate("/job-openings")}
                      >
                        <Typography variant="body-medium">
                          View All Jobs
                        </Typography>
                      </Button>
                    </Box>

                    {isLoadingJobs ? (
                      <Skeleton variant="rounded" height={180} />
                    ) : jobs.length > 0 ? (
                      jobs.slice(0, 3).map((job) => (
                        <Box
                          key={job._id}
                          sx={{
                            ...innerMetricCard(theme),
                            ...flexSpacebetween,
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body-medium">
                              {job.title}
                            </Typography>
                            <Typography
                              variant="body-medium"
                              sx={{ color: theme.palette.black.secondary }}
                            >
                              {job.company} · {job.location} · {job.workMode}
                            </Typography>
                          </Box>
                          <Button
                            size="small"
                            sx={primaryContainedBtn(theme)}
                            onClick={() => onNavigate("/job-openings")}
                          >
                            <Typography variant="body-medium">
                              {job.isApplied ? "Applied" : "Apply"}
                            </Typography>
                          </Button>
                        </Box>
                      ))
                    ) : (
                      <Box sx={innerMetricCard(theme)}>
                        <Typography
                          variant="body-medium"
                          sx={{ color: theme.palette.black.secondary }}
                        >
                          Explore active openings and manage your application
                          pipeline from Applied to Offer.
                        </Typography>
                        <Button
                          sx={{ ...primaryContainedBtn(theme), mt: 1.5 }}
                          onClick={() => onNavigate("/job-tracker")}
                        >
                          <Typography variant="caption">
                            Open Job Tracker
                          </Typography>
                        </Button>
                      </Box>
                    )}
                  </Box>
                )}
              </>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default DashboardPreviewSection;
