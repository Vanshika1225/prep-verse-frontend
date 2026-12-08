import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useState, type MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Logo from "@/components/Logo";

const SECTION_LINKS = [
  { label: "Features", sectionId: "features" },
  { label: "Roadmap", sectionId: "roadmaps" },
  { label: "Testimonials", sectionId: "testimonials" },
];

const RESOURCE_LINKS = [
  { label: "DSA Practice", path: "/practice/patterns" },
  { label: "Roadmaps", path: "/roadmap" },
  { label: "Job Openings", path: "/job-openings" },
  { label: "Study Planner", path: "/study-planner" },
  // { label: "Resume Builder", path: "/resume-builder" },
];

const Navbar = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [resourceAnchor, setResourceAnchor] = useState<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      void navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenResources = (e: MouseEvent<HTMLButtonElement>) => {
    setResourceAnchor(e.currentTarget);
  };

  const handleCloseResources = () => {
    setResourceAnchor(null);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: alpha(theme.palette.white.main, 0.94),
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${theme.palette.border.main}`,
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          width: "95%",
          mx: "auto",
          py: 1,
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box sx={{ cursor: "pointer" }} onClick={() => void navigate("/")}>
          <Logo />
        </Box>

        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 3,
          }}
        >
          {SECTION_LINKS.map((item) => (
            <Typography
              key={item.sectionId}
              variant="body-medium"
              onClick={() => handleSectionClick(item.sectionId)}
              sx={{
                cursor: "pointer",
                color: theme.palette.appText.main,
                "&:hover": {
                  color: theme.palette.primary.main,
                },
              }}
            >
              {item.label}
            </Typography>
          ))}

          <Button
            onClick={handleOpenResources}
            endIcon={<KeyboardArrowDownIcon />}
            sx={{
              textTransform: "none",
              color: theme.palette.appText.main,
              px: 1,
              "&:hover": {
                bgcolor: "transparent",
                color: theme.palette.primary.main,
              },
            }}
          >
            <Typography variant="body-medium">Resources</Typography>
          </Button>

          <Menu
            anchorEl={resourceAnchor}
            open={Boolean(resourceAnchor)}
            onClose={handleCloseResources}
          >
            {RESOURCE_LINKS.map((item) => (
              <MenuItem
                key={item.path}
                onClick={() => {
                  handleCloseResources();
                  void navigate(item.path);
                }}
              >
                <Typography
                  variant="body-medium"
                  sx={{ color: theme.palette.appText.main }}
                >
                  {item.label}
                </Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>

        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
          {isLoggedIn ? (
            <Button
              variant="contained"
              sx={{
                px: 3,
                bgcolor: theme.palette.primary.main,
                color: theme.palette.white.main,
                textTransform: "none",
                "&:hover": { bgcolor: theme.palette.primary.dark },
              }}
              onClick={() => {
                void navigate("/dashboard");
              }}
            >
              <Typography variant="body-medium">Dashboard</Typography>
            </Button>
          ) : (
            <>
              <Button
                variant="outlined"
                sx={{
                  px: 2.5,
                  borderColor: theme.palette.border.main,
                  color: theme.palette.black.main,
                  textTransform: "none",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    bgcolor: theme.palette.white.main300,
                  },
                }}
                onClick={() => {
                  void navigate("/login");
                }}
              >
                <Typography variant="body-medium">Log in</Typography>
              </Button>
              <Button
                variant="contained"
                sx={{
                  px: 3.5,
                  bgcolor: theme.palette.primary.main,
                  color: theme.palette.white.main,
                  textTransform: "none",
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: theme.palette.primary.dark,
                    boxShadow: "none",
                  },
                }}
                onClick={() => {
                  void navigate("/signup");
                }}
              >
                <Typography variant="body-medium">Get Started</Typography>
              </Button>
            </>
          )}
        </Box>

        <IconButton
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          sx={{
            display: { xs: "inline-flex", md: "none" },
            color: theme.palette.black.main,
          }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        <Box sx={{ width: 260, p: 2 }}>
          <Box sx={{ mb: 2 }}>
            <Logo />
          </Box>
          <List>
            {SECTION_LINKS.map((item) => (
              <ListItemButton
                key={item.sectionId}
                onClick={() => handleSectionClick(item.sectionId)}
              >
                <ListItemText
                  primary={
                    <Typography variant="body-medium">{item.label}</Typography>
                  }
                />
              </ListItemButton>
            ))}
            {RESOURCE_LINKS.map((item) => (
              <ListItemButton
                key={item.path}
                onClick={() => {
                  setMobileOpen(false);
                  void navigate(item.path);
                }}
              >
                <ListItemText
                  primary={
                    <Typography variant="body-medium">{item.label}</Typography>
                  }
                />
              </ListItemButton>
            ))}
          </List>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25, mt: 2 }}>
            {isLoggedIn ? (
              <Button
                fullWidth
                variant="contained"
                sx={{
                  bgcolor: theme.palette.primary.main,
                  color: theme.palette.white.main,
                  textTransform: "none",
                }}
                onClick={() => {
                  setMobileOpen(false);
                  void navigate("/dashboard");
                }}
              >
                <Typography variant="body-medium">Dashboard</Typography>
              </Button>
            ) : (
              <>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    borderColor: theme.palette.border.main,
                    color: theme.palette.black.main,
                    textTransform: "none",
                  }}
                  onClick={() => {
                    setMobileOpen(false);
                    void navigate("/login");
                  }}
                >
                  <Typography variant="body-medium">Log in</Typography>
                </Button>
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    bgcolor: theme.palette.primary.main,
                    color: theme.palette.white.main,
                    textTransform: "none",
                  }}
                  onClick={() => {
                    setMobileOpen(false);
                    void navigate("/signup");
                  }}
                >
                  <Typography variant="body-medium">Get Started</Typography>
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;