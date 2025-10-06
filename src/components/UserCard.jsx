import React, { useState } from "react";
import { Card, CardHeader, CardContent, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";
import TrendChart from "./TrendChart";

export default function UserCard({ u }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <Box
      sx={{
        perspective: "1000px",
        width: 390,
        height: 480,
        cursor: "pointer",
        margin: "20px auto",
      }}
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* FRONT SIDE */}
        <Card
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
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

            <Box mt={1}>
              <TrendChart trend={u.improvement_trend} />
            </Box>
          </CardContent>
        </Card>

        {/* BACK SIDE */}
        <Card
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderRadius: 3,
            boxShadow: 3,
            background: "linear-gradient(135deg, #512da8, #673ab7)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            p: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            📞 Contact: {u.contact_number}
          </Typography>

          <Typography variant="subtitle1" gutterBottom>
            Fitness Breakdown
          </Typography>

          <Typography variant="body2">
            Sit-ups: {u.fitness_scores.situps}
          </Typography>
          <Typography variant="body2">
            Vertical Jump: {u.fitness_scores.vertical_jump} cm
          </Typography>
          <Typography variant="body2">
            Endurance: {u.fitness_scores.endurance} m
          </Typography>

          <Typography variant="caption" sx={{ mt: 2, opacity: 0.8 }}>
            (Tap to flip back)
          </Typography>
        </Card>
      </motion.div>
    </Box>
  );
}
