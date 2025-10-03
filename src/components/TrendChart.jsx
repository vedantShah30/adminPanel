import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Box } from "@mui/material";

export default function TrendChart({ trend }) {
  const data = trend.map((val, i) => ({
    attempt: i + 1,
    score: val,
  }));

  return (
    <Box mt={2} height={150}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line type="monotone" dataKey="score" stroke="#1976d2" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="attempt" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
}
