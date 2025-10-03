import React, { useState } from "react";
import usersData from "../dummy.json";
import {
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid
} from "@mui/material";

const AthleteDashboard = () => {
  const [sortKey, setSortKey] = useState("pushups");
  const [sortOrder, setSortOrder] = useState("desc");

  const sortedData = [...usersData].sort((a, b) => {
    const valA = a.fitness_scores[sortKey];
    const valB = b.fitness_scores[sortKey];
    return sortOrder === "asc" ? valA - valB : valB - valA;
  });

  return (
    <div>
      {/* Sorting Controls */}
      <FormControl sx={{ m: 2, minWidth: 150 }}>
        <InputLabel>Exercise</InputLabel>
        <Select
          value={sortKey}
          label="Exercise"
          onChange={(e) => setSortKey(e.target.value)}
        >
          <MenuItem value="pushups">Pushups</MenuItem>
          <MenuItem value="situps">Situps</MenuItem>
          <MenuItem value="squats">Squats</MenuItem>
          <MenuItem value="sprints">Sprints</MenuItem>
        </Select>
      </FormControl>

      <FormControl sx={{ m: 2, minWidth: 150 }}>
        <InputLabel>Order</InputLabel>
        <Select
          value={sortOrder}
          label="Order"
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <MenuItem value="asc">Ascending</MenuItem>
          <MenuItem value="desc">Descending</MenuItem>
        </Select>
      </FormControl>

      {/* Athlete Cards */}
      <Grid container spacing={2}>
        {sortedData.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{user.name}</Typography>
                <Typography>{user.age} yrs | {user.gender} | {user.state}</Typography>
                <Typography>Sport: {user.sport}</Typography>
                <Typography>Score: {user.score}</Typography>
                <Typography variant="subtitle2">Fitness Scores:</Typography>
                {Object.entries(user.fitness_scores).map(([exercise, value]) => (
                  <Typography key={exercise}>{exercise}: {value}</Typography>
                ))}
                <Typography color={user.verified ? "green" : "red"}>
                  {user.verified ? "✔ Verified" : "✘ Not Verified"}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default AthleteDashboard;
