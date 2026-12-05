import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";

import {
  clearAllBtn,
  filterBarCard,
  filterTopRow,
  searchInputStyle,
  selectDropdownStyle,
} from "../style";
import type { JobFilterBarProps } from "../types";

const JobFilterBar = ({
  filters,
  filterOptions,
  onChange,
  onClear,
}: JobFilterBarProps) => {
  const theme = useTheme();

  return (
    <Box sx={filterBarCard}>
      <Box sx={filterTopRow}>
        <TextField
          placeholder="Search by title, company, or skill..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value, page: 1 })}
          sx={searchInputStyle}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon
                    sx={{ color: theme.palette.black.secondary, fontSize: 19 }}
                  />
                </InputAdornment>
              ),
            },
          }}
        />

        <Select
          displayEmpty
          value={filters.location}
          onChange={(e) => onChange({ location: e.target.value, page: 1 })}
          MenuProps={{
            slotProps: {
              paper: {
                sx: {
                  maxHeight: 300,
                  overflowY: "auto",
                },
              },
            },
          }}
          sx={selectDropdownStyle}
        >
          <MenuItem value="">All Locations</MenuItem>
          {(filterOptions?.locations ?? []).map((loc) => (
            <MenuItem key={loc} value={loc}>
              {loc}
            </MenuItem>
          ))}
        </Select>

        <Select
          displayEmpty
          value={filters.experience}
          onChange={(e) => onChange({ experience: e.target.value, page: 1 })}
          sx={selectDropdownStyle}
        >
          <MenuItem value="">All Experience</MenuItem>
          {(filterOptions?.experience ?? ["0-1", "1-3", "3-5", "5+"]).map(
            (exp) => (
              <MenuItem key={exp} value={exp}>
                {exp} Yrs
              </MenuItem>
            ),
          )}
        </Select>

        <Select
          displayEmpty
          value={filters.jobType}
          onChange={(e) => onChange({ jobType: e.target.value, page: 1 })}
          sx={selectDropdownStyle}
        >
          <MenuItem value="">All Job Types</MenuItem>
          {(
            filterOptions?.jobTypes ?? [
              "Full Time",
              "Part Time",
              "Internship",
              "Contract",
            ]
          ).map((jt) => (
            <MenuItem key={jt} value={jt}>
              {jt}
            </MenuItem>
          ))}
        </Select>

        <Typography onClick={onClear} sx={clearAllBtn}>
          Clear All
        </Typography>
      </Box>
    </Box>
  );
};

export default JobFilterBar;
