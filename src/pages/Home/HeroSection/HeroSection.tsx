import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
// import DescriptionIcon from "@mui/icons-material/Description";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  Button,
  Checkbox,
  Container,
  InputAdornment,
  LinearProgress,
  Skeleton,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";

import { DAYS, HERO_PILLARS, SIDEBAR_NAV } from "../constant";
import {
  browserDot,
  dashboardMockupFrame,
  dashboardMockupTopBar,
  dashboardMockupWrapper,
  disciplineRing,
  fiteredPatternStyle,
  flexColumn,
  heatmapCell,
  heroGrid,
  heroMiniCard,
  heroMiniCardsGrid,
  heroMiniIconBox,
  heroPillBadge,
  heroSection,
  labelSidebarItem,
  liveDashboard,
  liveDashboardBody,
  liveDashboardShell,
  liveDashboardSidebar,
  liveKpiGrid,
  liveMidGrid,
  liveMiniCard,
  liveMiniCardWrapper,
  liveSidebarItem,
  primaryContainedBtn,
  secondaryOutlinedBtn,
  streakBadge,
  studyPlanLinearProgress,
  todaysPlanDashboard,
  upcommingContestWrapper,
  weeklyACtiviyDashboardWrapper,
} from "../style";
import type { HeroSectionProps, PlannerPreviewTask } from "../types";

const HeroSection = ({
  heroDashboard,
  isLoadingDashboard,
  onExploreFeatures,
  onGetStarted,
  onNavigate,
}: HeroSectionProps) => {
  const theme = useTheme();
  const [taskState, setTaskState] = useState<{
    source: PlannerPreviewTask[];
    tasks: PlannerPreviewTask[];
  }>(() => ({
    source: heroDashboard.todayTasks,
    tasks: heroDashboard.todayTasks,
  }));
  const tasks =
    taskState.source === heroDashboard.todayTasks
      ? taskState.tasks
      : heroDashboard.todayTasks;
  const [patternQuery, setPatternQuery] = useState("");

  const toggleTask = (id: string) => {
    setTaskState((prev) => {
      const currentTasks =
        prev.source === heroDashboard.todayTasks
          ? prev.tasks
          : heroDashboard.todayTasks;

      return {
        source: heroDashboard.todayTasks,
        tasks: currentTasks.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t,
        ),
      };
    });
  };

  const filteredPatterns = heroDashboard.patterns.filter((p) =>
    p.name.toLowerCase().includes(patternQuery.trim().toLowerCase()),
  );

  const completedCount = tasks.filter((t) => t.completed).length;
  const taskPercent =
    heroDashboard.totalTodayTasks > 0
      ? Math.round((completedCount / heroDashboard.totalTodayTasks) * 100)
      : 0;

  return (
    <Box id="hero" component="section" sx={heroSection(theme)}>
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        <Box sx={heroGrid}>
          <Box sx={flexColumn}>
            <Box sx={heroPillBadge(theme)}>
              <AutoAwesomeIcon fontSize="small" />
              <Typography variant="body-medium">
                All-in-One Career Prep Platform
              </Typography>
            </Box>

            <Typography variant="h4-medium">One Platform.</Typography>
            <Typography variant="h4-medium">Complete Preparation.</Typography>
            <Typography
              variant="h4-medium"
              sx={{ color: theme.palette.primary.main, mb: 2.5 }}
            >
              Endless Opportunities.
            </Typography>

            <Typography
              variant="p-medium"
              sx={{
                color: theme.palette.black.secondary,
                maxWidth: 500,
                mb: 3.5,
              }}
            >
              Master DSA, track jobs, plan your study, analyze performance, and
              stay consistent — all in one powerful platform.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.75 }}>
              <Button
                sx={primaryContainedBtn(theme)}
                endIcon={<ArrowForwardIcon />}
                onClick={onGetStarted}
              >
                <Typography variant="body-medium">Get Started Free</Typography>
              </Button>
              <Button
                sx={secondaryOutlinedBtn(theme)}
                onClick={onExploreFeatures}
              >
                <Typography variant="p-medium">Explore Features</Typography>
              </Button>
            </Box>

            <Box sx={heroMiniCardsGrid}>
              {HERO_PILLARS.map((item) => (
                <Box
                  key={item.title}
                  sx={heroMiniCard(theme)}
                  onClick={() => onNavigate(item.route)}
                >
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Box sx={heroMiniIconBox(theme)}>{item.icon}</Box>
                    <Box sx={flexColumn}>
                      <Typography variant="body-medium">
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body1-medium"
                        sx={{ color: theme.palette.black.secondary }}
                      >
                        {item.subtitle}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={dashboardMockupWrapper}>
            <Box sx={dashboardMockupFrame(theme)}>
              <Box sx={dashboardMockupTopBar(theme)}>
                <Box
                  sx={browserDot(
                    theme.palette.secondary.main500 ??
                      theme.palette.secondary.main,
                  )}
                />
                <Box
                  sx={browserDot(
                    theme.palette.primary.main200 ?? theme.palette.primary.main,
                  )}
                />
                <Box sx={browserDot(theme.palette.success.main)} />
                <Typography
                  variant="body-medium"
                  sx={{ color: theme.palette.black.secondary, ml: 1 }}
                >
                  PrepVerse
                </Typography>
              </Box>

              {isLoadingDashboard ? (
                <Skeleton variant="rectangular" height={440} />
              ) : (
                <Box sx={liveDashboardShell(theme)}>
                  <Box sx={liveDashboardSidebar(theme)}>
                    <Typography
                      variant="body-medium"
                      sx={{ color: theme.palette.white.main, px: 1, mb: 1 }}
                    >
                      PrepVerse
                    </Typography>
                    {SIDEBAR_NAV.map((nav) => (
                      <Box
                        key={nav.label}
                        sx={liveSidebarItem(theme, nav.active)}
                        onClick={() => onNavigate(nav.route)}
                      >
                        {nav.icon}
                        <Typography
                          variant="body1-medium"
                          sx={labelSidebarItem(theme, nav.active)}
                        >
                          {nav.label}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Box sx={liveDashboardBody}>
                    <Box sx={liveDashboard}>
                      <Box sx={flexColumn}>
                        <Typography variant="body-medium">
                          Good morning, {heroDashboard.userName}!
                        </Typography>
                        <Typography
                          variant="body-medium"
                          sx={{ color: theme.palette.black.secondary }}
                        >
                          Let's keep building your dream career.
                        </Typography>
                      </Box>
                      <Box sx={streakBadge(theme)}>
                        <LocalFireDepartmentIcon fontSize="small" />
                        <Typography variant="body-medium">
                          {heroDashboard.streakDays} Day Streak
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={liveKpiGrid}>
                      {heroDashboard.kpis.map((kpi) => (
                        <Box
                          key={kpi.label}
                          sx={{ ...liveMiniCard(theme), ...flexColumn }}
                        >
                          <Typography
                            variant="body1-medium"
                            sx={{
                              color: theme.palette.black.secondary,
                              display: "block",
                            }}
                          >
                            {kpi.label}
                          </Typography>
                          <Typography variant="body1-medium">
                            {kpi.value}
                          </Typography>
                          <Typography
                            variant="body-medium"
                            sx={{ color: theme.palette.success.main100 }}
                          >
                            {kpi.trend}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    <Box sx={liveMidGrid}>
                      <Box sx={liveMiniCard(theme)}>
                        <Typography
                          variant="body-medium"
                          sx={{ color: theme.palette.black.main, mb: 0.75 }}
                        >
                          Today's Plan
                        </Typography>
                        {tasks.map((task) => (
                          <Box
                            key={task.id}
                            onClick={() => toggleTask(task.id)}
                            sx={todaysPlanDashboard}
                          >
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <Checkbox
                                size="small"
                                checked={task.completed}
                                sx={{
                                  p: 0.5,
                                  color: theme.palette.primary.main,
                                }}
                              />
                              <Typography
                                variant="body-medium"
                                sx={{
                                  color: theme.palette.appText.main,
                                  textDecoration: task.completed
                                    ? "line-through"
                                    : "none",
                                }}
                              >
                                {task.title}
                              </Typography>
                            </Box>
                          </Box>
                        ))}
                        <Box sx={{ mt: 1 }}>
                          <Typography
                            variant="body-medium"
                            sx={{ color: theme.palette.black.secondary }}
                          >
                            {completedCount}/{heroDashboard.totalTodayTasks}{" "}
                            tasks ({taskPercent}%)
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={taskPercent}
                            sx={studyPlanLinearProgress}
                          />
                        </Box>
                      </Box>

                      <Box sx={{ ...liveMiniCard(theme), textAlign: "center" }}>
                        <Typography variant="body-medium">
                          Discipline Score
                        </Typography>
                        <Box sx={disciplineRing(theme)}>
                          <Typography variant="h5-bold">
                            {heroDashboard.disciplineScore}
                          </Typography>
                        </Box>
                        <Typography
                          variant="body-medium"
                          sx={{
                            color: theme.palette.black.secondary,
                            display: "block",
                          }}
                        >
                          {heroDashboard.disciplinePercentileText}
                        </Typography>
                        <Typography
                          variant="body-medium"
                          sx={{ color: theme.palette.success.main100 }}
                        >
                          {heroDashboard.disciplineTrend}
                        </Typography>
                      </Box>

                      <Box sx={liveMiniCard(theme)}>
                        <Typography variant="body-medium" sx={{ mb: 1 }}>
                          Weekly Activity
                        </Typography>
                        <Box sx={weeklyACtiviyDashboardWrapper}>
                          {DAYS.map((d, i) => (
                            <Typography
                              key={i}
                              variant="body-medium"
                              sx={{ color: theme.palette.black.secondary }}
                            >
                              {d}
                            </Typography>
                          ))}
                        </Box>
                        <Box
                          sx={{
                            ...flexColumn,
                            gap: 0.5,
                          }}
                        >
                          {heroDashboard.weeklyHeatmap.map((row, rIdx) => (
                            <Box
                              key={rIdx}
                              sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(7, 1fr)",
                                gap: 0.5,
                              }}
                            >
                              {row.map((cell, cIdx) => (
                                <Box key={cIdx} sx={heatmapCell(theme, cell)} />
                              ))}
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "1.35fr 1fr" },
                        gap: 1.25,
                      }}
                    >
                      <Box sx={liveMiniCard(theme)}>
                        <Box sx={liveMiniCardWrapper}>
                          <Typography variant="body-medium">
                            DSA Practice · Pattern-wise
                          </Typography>
                          <TextField
                            size="small"
                            placeholder="Search..."
                            value={patternQuery}
                            onChange={(e) => setPatternQuery(e.target.value)}
                            slotProps={{
                              input: {
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                  </InputAdornment>
                                ),
                              },
                            }}
                            sx={{ width: 130 }}
                          />
                        </Box>
                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: 1,
                          }}
                        >
                          {filteredPatterns.slice(0, 3).map((pat) => (
                            <Box
                              key={pat.name}
                              onClick={() => onNavigate("/practice/patterns")}
                              sx={fiteredPatternStyle}
                            >
                              <Typography
                                variant="body-medium"
                                sx={{
                                  display: "block",
                                }}
                              >
                                {pat.name}
                              </Typography>
                              <Typography
                                variant="body-medium"
                                sx={{ color: theme.palette.black.secondary }}
                              >
                                {pat.solved}/{pat.total}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      </Box>

                      {heroDashboard.contests[0] && (
                        <Box sx={liveMiniCard(theme)}>
                          <Box sx={upcommingContestWrapper}>
                            <EmojiEventsIcon
                              fontSize="small"
                              sx={{ color: theme.palette.primary.main }}
                            />
                            <Typography variant="body-medium">
                              Upcoming Contest
                            </Typography>
                          </Box>
                          <Typography
                            variant="body-medium"
                            sx={{
                              color: theme.palette.appText.main,
                              display: "block",
                            }}
                          >
                            {heroDashboard.contests[0].title}
                          </Typography>
                          <Typography
                            variant="body-medium"
                            sx={{
                              color: theme.palette.black.secondary,
                              display: "block",
                              mb: 1,
                            }}
                          >
                            {heroDashboard.contests[0].startTime} ·{" "}
                            {heroDashboard.contests[0].durationLabel}
                          </Typography>
                          <Button
                            size="small"
                            fullWidth
                            sx={primaryContainedBtn(theme)}
                            onClick={() => onNavigate("/practice/contests")}
                          >
                            <Typography variant="body-medium">
                              View Contests
                            </Typography>
                          </Button>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
