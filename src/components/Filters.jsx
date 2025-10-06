import React from "react";
import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from "@mui/material";

export default function Filters({ filters, setFilters, view, setView, users }) {
  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* Min Score */}
        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            type="number"
            label="Min Score"
            value={filters.threshold}
            variant="outlined"
            size="small"
            onChange={(e) =>
              setFilters({ ...filters, threshold: Number(e.target.value) })
            }
          />
        </Grid>
        {/* Max Age*/ }
        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            type="number"
            label="Max Age"
            value={filters.maxAge}
            variant="outlined"
            size="small"
            onChange={(e) =>
              setFilters({ ...filters, maxAge: Number(e.target.value) })
            }
          />
        </Grid>
        {/* Gender */}
        <Grid item xs={12} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>Gender</InputLabel>
            <Select
              value={filters.gender}
              onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
            </Select>
          </FormControl>
        </Grid>

      {/* Region */}
      <Grid item xs={12} md={3}>
        <FormControl fullWidth size="small">
          <InputLabel>Region</InputLabel>
          <Select
            value={filters.region}
            onChange={(e) => setFilters({ ...filters, region: e.target.value })}
          >
            <MenuItem value="All">All</MenuItem>
            {[...new Set(users.map((u) => u.region))].map((r) => (
              <MenuItem key={r} value={r}>
                {r}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      {/* Status */}
      <Grid item xs={12} md={3}>
        <FormControl fullWidth size="small">
          <InputLabel>Status</InputLabel>
          <Select
            value={filters.flagged}
            onChange={(e) => setFilters({ ...filters, flagged: e.target.value })}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Verified">Verified</MenuItem>
            <MenuItem value="Flagged">Flagged</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      {/* Sports Preference */}
      {/* <Grid item xs={12} md={3}>
        <FormControl fullWidth>
            <InputLabel>Sport</InputLabel>
            <Select
            value={filters.sport}
            onChange={(e) => setFilters({ ...filters, sport: e.target.value })}
            >
            <MenuItem value="All">All</MenuItem>
            {[...new Set(users.map((u) => u.sport_preference))].map((s) => (
                <MenuItem key={s} value={s}>
                {s}
                </MenuItem>
            ))}
            </Select>
        </FormControl>
        </Grid> */}
        <Grid item xs={12} md={3}>
            <TextField
                fullWidth size="small"
                label="Search by Sport"
                value={filters.sport}
                onChange={(e) =>
                setFilters({ ...filters, sport: e.target.value })
                }
            />
        </Grid>
      {/* Switch View */}
      <Grid item xs={12} md={2} display="flex" alignItems="center">
        <Button
          variant="contained"
          onClick={() => setView(view === "card" ? "table" : "card")}
          fullWidth size="small"
        >
          Switch to {view === "card" ? "Table" : "Card"} View
        </Button>
      </Grid>
    </Grid>
  );
}
