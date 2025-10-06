import React from "react";
import { Card, CardHeader, CardContent, Typography, Box } from "@mui/material";
import TrendChart from "./TrendChart";

export default function UserCard({ u }) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        transition: "transform 0.2s",
        "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
        border: u.cheat_flag ? "1px solid #ef5350" : "1px solid #377d35",
      }}
    >
      <CardHeader
        title={u.name}
        subheader={`${u.age} yrs | ${u.gender} | ${u.region}`}
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          Sport: <b>{u.sport_preference}</b>
        </Typography>

        <Typography
          variant="h6"
          sx={{
            mt: 1,
            background: "linear-gradient(45deg, #1976d2, #42a5f5)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🏅 Score: {u.overall_fitness_score}
        </Typography>

        <Box mt={1}>
          <Typography variant="subtitle2">Fitness Scores:</Typography>
          <Typography variant="body2">
            Sit-ups: {u.fitness_scores.situps} | Vertical Jump: {u.fitness_scores.vertical_jump} cm | Endurance: {u.fitness_scores.endurance} m
          </Typography>
        </Box>

        <Typography
          sx={{ mt: 1, fontWeight: "bold" }}
          color={u.cheat_flag ? "error.main" : "success.main"}
        >
          {u.cheat_flag ? "⚠️ Flagged Athlete" : "✔ Verified"}
        </Typography>

        <TrendChart trend={u.improvement_trend} />
      </CardContent>
    </Card>
  );
}
