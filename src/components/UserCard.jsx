import React from "react";
import { Card, CardHeader, CardContent, Typography, Box } from "@mui/material";
import TrendChart from "./TrendChart";

export default function UserCard({ u }) {
  return (
    <Card>
      <CardHeader title={u.name} />
      <CardContent>
        <Typography variant="body2">
          {u.age} yrs | {u.gender} | {u.region}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Sport: {u.sport_preference}
        </Typography>

        {/* Overall Score */}
        <Typography variant="h6" sx={{ mt: 1 }}>
          Score: {u.overall_fitness_score}
        </Typography>

        {/* Fitness Scores Section */}
        <Box mt={1}>
          <Typography variant="subtitle2">Fitness Scores:</Typography>
          <ul style={{ marginTop: 4 }}>
            <li>Sit-ups: {u.fitness_scores.situps}</li>
            <li>Vertical Jump: {u.fitness_scores.vertical_jump} cm</li>
            <li>Endurance: {u.fitness_scores.endurance} m</li>
          </ul>
        </Box>

        {/* Explainability */}
        <Box mt={1}>
          <Typography variant="subtitle2">Explainability:</Typography>
          <ul>
            <li>{u.explainability.angles}</li>
            <li>{u.explainability.timings}</li>
            <li>{u.explainability.reps} reps</li>
          </ul>
        </Box>

        {/* Status */}
        <Typography
          sx={{ mt: 1, fontWeight: "bold" }}
          color={u.cheat_flag ? "error" : "success.main"}
        >
          {u.cheat_flag
            ? "⚠️ Flagged (Suspected Cheat)"
            : "✔ Verified"}
        </Typography>

        {/* Trend Chart */}
        <TrendChart trend={u.improvement_trend} />
      </CardContent>
    </Card>
  );
}
