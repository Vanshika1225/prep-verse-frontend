import podiumImage from "@assets/troffy-logo.png";
import {
  ArrowDownwardRounded,
  ArrowUpwardRounded,
  EmojiEventsOutlined,
  InsightsRounded,
  LightbulbOutlined,
} from "@mui/icons-material";
import { Box, Skeleton, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import { parseYMD } from "../ContestsUtils";
import {
  card,
  chartBoxStyle,
  deltaStyle,
  iconStyle,
  ratingCardStyle,
  statBoxWrapper,
} from "../style";
import { type RatingCardProps } from "../types";

import BarChart from "@/components/ChartComponent/BarChart";
import NoDataFound from "@/components/NoDataFound/NoDataFound";
import { useGetContestAnalyticsQuery } from "@/services/contestsApi";
import { formatDate, formatNumber } from "@/utils/DateUtilityFunctions";

const CardHeader = ({ title }: { title: string }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Typography
        variant="p-bold"
        sx={{
          color: theme.palette.appText.main,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
};

const RING_PROGRESS = 0.8;

const Donut = ({
  value,
  loading = false,
  size = 111,
}: {
  value: number;
  loading?: boolean;
  size?: number;
}) => {
  const theme = useTheme();

  const stroke = size < 90 ? 8 : 11;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  if (loading) {
    return (
      <Box
        sx={{
          width: size,
          height: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Skeleton variant="circular" width={size} height={size} />
      </Box>
    );
  }

  return (
    <Box sx={{ position: "relative", width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: "rotate(-90deg)", display: "block" }}
      >
        {/* Empty ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#ece6ff"
          strokeWidth={stroke}
        />

        {/* Progress ring only when value > 0 */}
        {value > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={theme.palette.primary.main}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference * RING_PROGRESS} ${circumference}`}
          />
        )}
      </svg>

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeItems: "center",
          textAlign: "center",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            variant="h5-bold"
            sx={{
              lineHeight: 1.1,
              color: theme.palette.appText.main,
            }}
          >
            {value}
          </Typography>

          <Typography
            variant="body1-medium"
            sx={{
              color: theme.palette.appText.muted,
              mt: "2px",
            }}
          >
            Contests
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

const Stat = ({
  label,
  value,
  loading = false,
}: {
  label: string;
  value: string | number;
  loading?: boolean;
}) => {
  const theme = useTheme();

  return (
    <Box sx={statBoxWrapper}>
      <Typography
        variant="body1-medium"
        sx={{ color: theme.palette.appText.muted }}
      >
        {label}
      </Typography>

      {loading ? (
        <Skeleton
          variant="text"
          width={45}
          height={22}
          sx={{ transform: "none", mt: "2px" }}
        />
      ) : (
        <Typography
          variant="body1-bold"
          sx={{ color: theme.palette.appText.main }}
        >
          {value}
        </Typography>
      )}
    </Box>
  );
};

const Delta = ({ value }: { value: number }) => {
  const theme = useTheme();
  const up = value >= 0;
  const Icon = up ? ArrowUpwardRounded : ArrowDownwardRounded;

  return (
    <Box
      component="span"
      sx={{
        ...deltaStyle,
        color: up ? theme.palette.success.main : theme.palette.error.main,
      }}
    >
      <Icon sx={{ fontSize: 13 }} />
      {formatNumber(Math.abs(value))}
    </Box>
  );
};

const RatingCard = ({
  icon,
  iconBg,
  label,
  value,
  footer,
  inline,
  fullWidth,
  loading = false,
}: RatingCardProps & { loading?: boolean }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        ...ratingCardStyle,
        border: `1px solid ${theme.palette.divider}`,
        gridColumn: fullWidth ? "1 / -1" : "auto",
        bgcolor: theme.palette.white.main,
      }}
    >
      <Box
        sx={{
          ...iconStyle,
          bgcolor: iconBg,
        }}
      >
        {icon}
      </Box>

      <Typography
        variant="body1-medium"
        sx={{ color: theme.palette.appText.secondary, minWidth: 0 }}
      >
        {label}
      </Typography>

      <Box sx={{ gridColumn: 2, mt: "8px" }}>
        {loading ? (
          <>
            <Skeleton
              variant="text"
              width={75}
              height={28}
              sx={{ transform: "none" }}
            />

            {!inline && (
              <Skeleton
                variant="text"
                width={65}
                height={16}
                sx={{
                  transform: "none",
                  mt: "6px",
                }}
              />
            )}
          </>
        ) : (
          <Box
            sx={{
              display: "flex",
              alignItems: "baseline",
              gap: "12px",
            }}
          >
            <Typography
              variant="h6-bold"
              sx={{
                lineHeight: "28px",
                color: theme.palette.appText.main,
              }}
            >
              {value}
            </Typography>

            {inline && footer}
          </Box>
        )}

        {!loading && !inline && footer && (
          <Box sx={{ mt: "6px", minHeight: 16 }}>{footer}</Box>
        )}
      </Box>
    </Box>
  );
};

const ContestSidebar = () => {
  const theme = useTheme();
  const compactLayout = useMediaQuery(
    "(min-width: 420px) and (max-width: 599.95px)",
  );
  const { data, isLoading } = useGetContestAnalyticsQuery();

  if (!data?.data && !isLoading) {
    return null;
  }

  const performance = data?.data?.performance ?? {
    participated: 0,
    won: 0,
    top10Finishes: 0,
    winRate: 0,
  };

  const ratings = data?.data?.ratings ?? {
    contestRating: 0,
    highestRating: 0,
    latestRatingChange: null,
    highestRatingDate: null,
  };

  const latestRatingChange = ratings.latestRatingChange;
  const highestRatingDate = ratings.highestRatingDate;

  const activity = data?.data?.activity ?? [];

  const Card = { ...card, p: "16px" };

  const activityChartData = activity.map((item) => {
    const { day, month } = parseYMD(item.date);

    return {
      name: `${day}/${String(month + 1).padStart(2, "0")}`,
      value: item.count,
    };
  });

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        containerType: "inline-size",
        containerName: "contest-sidebar",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          gap: 2,
          "@container contest-sidebar (min-width: 420px)": {
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          },
          alignItems: "stretch",
        }}
      >
        <Box sx={{ ...Card, pb: "22px", minWidth: 0 }}>
          <CardHeader title="Contest Performance" />

          <Box
            sx={{
              ...chartBoxStyle,
              ...(compactLayout && {
                gridTemplateColumns: "76px minmax(0, 1fr)",
                columnGap: "12px",
              }),
            }}
          >
            <Donut
              value={performance.participated}
              loading={isLoading}
              size={compactLayout ? 76 : 111}
            />

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: compactLayout ? "8px" : "14px",
                minWidth: 0,
              }}
            >
              <Stat
                label="Participated"
                value={performance.participated}
                loading={isLoading}
              />

              <Stat label="Won" value={performance.won} loading={isLoading} />

              <Stat
                label="Top 10 Finishes"
                value={performance.top10Finishes}
                loading={isLoading}
              />

              <Stat
                label="Win Rate"
                value={`${Number(performance.winRate.toFixed(1))}%`}
                loading={isLoading}
              />
            </Box>
          </Box>
        </Box>

        <Box sx={{ ...Card, minWidth: 0 }}>
          <CardHeader title="Ratings Overview" />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: compactLayout ? "1fr" : "1fr 1fr",
              gap: "14px",
              mt: "16px",
            }}
          >
            <RatingCard
              icon={
                <InsightsRounded
                  sx={{ fontSize: 18, color: theme.palette.primary.main }}
                />
              }
              iconBg={theme.palette.secondary.main100 ?? ""}
              label="Contest Rating"
              value={ratings.contestRating ?? "-"}
              loading={isLoading}
              footer={
                latestRatingChange !== null &&
                latestRatingChange !== undefined ? (
                  <Delta value={latestRatingChange} />
                ) : undefined
              }
            />

            <RatingCard
              icon={
                <EmojiEventsOutlined
                  sx={{ fontSize: 18, color: theme.palette.warning.main }}
                />
              }
              iconBg={theme.palette.secondary.main100 ?? ""}
              label="Highest Rating"
              value={ratings.highestRating ?? "-"}
              loading={isLoading}
              footer={
                highestRatingDate ? (
                  <Typography
                    sx={{
                      fontSize: 11.5,
                      color: theme.palette.appText.muted,
                    }}
                  >
                    {formatDate(highestRatingDate, false)}
                  </Typography>
                ) : undefined
              }
            />
          </Box>
        </Box>
      </Box>

      <Box sx={{ ...Card, pb: "18px" }}>
        <CardHeader title="Contest Activity" />

        <Box sx={{ mt: "16px" }}>
          {isLoading ? (
            <Skeleton
              variant="rounded"
              width="100%"
              height={220}
              sx={{ borderRadius: "8px" }}
            />
          ) : activityChartData.length === 0 ? (
            <NoDataFound message="Your contest activity will appear here after you participate in contests." />
          ) : (
            <BarChart
              data={activityChartData}
              height={220}
              color={theme.palette.primary.main}
              showGrid={false}
              showTooltip
            />
          )}
        </Box>
      </Box>

      <Box
        sx={{
          ...Card,
          position: "relative",
          overflow: "hidden",
          minHeight: 142,
          bgcolor: theme.palette.primary.main100,
          borderColor: theme.palette.primary.main100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              mb: 1.5,
            }}
          >
            <LightbulbOutlined
              sx={{ fontSize: 20, color: theme.palette.primary.main }}
            />

            <Typography
              variant="body-bold"
              sx={{
                color: theme.palette.appText.main,
              }}
            >
              Tips
            </Typography>
          </Box>

          <Typography
            variant="body1-medium"
            sx={{
              maxWidth: 190,
              color: theme.palette.appText.muted,
            }}
          >
            Regularly participating in contests helps you improve speed,
            accuracy and climb the leaderboard.
          </Typography>
        </Box>

        <Box
          component="img"
          src={podiumImage}
          alt="Contest tips"
          sx={{
            width: 112,
            height: 96,
            objectFit: "contain",
            flexShrink: 0,
            alignSelf: "center",
          }}
        />
      </Box>
    </Box>
  );
};

export default ContestSidebar;
