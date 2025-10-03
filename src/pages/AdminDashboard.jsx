import React, { useState, useEffect } from "react";
import usersData from "../../dummy.json";
import { Typography, Grid, Box } from "@mui/material";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
} from "@tanstack/react-table";

import Filters from "../components/Filters";
import UserTable from "../components/UserTable";
import UserCard from "../components/UserCard";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({
    threshold: 0,
    gender: "All",
    region: "All",
    flagged: "All",
    sport: "All",
    maxAge: 25,
  });
  const [view, setView] = useState("card");

  useEffect(() => {
    setUsers(usersData);
  }, []);

  const filteredUsers = users.filter((u) => {
    return (
      u.overall_fitness_score >= filters.threshold &&
      u.age <= filters.maxAge &&
      (filters.gender === "All" || u.gender === filters.gender) &&
      (filters.region === "All" || u.region === filters.region) &&
      (filters.flagged === "All" ||
        (filters.flagged === "Flagged" && u.cheat_flag) ||
        (filters.flagged === "Verified" && !u.cheat_flag)) && 
        // (filters.sport === "All" || u.sport_preference === filters.sport)
        (filters.sport === "All" || 
            u.sport_preference.toLowerCase().includes(filters.sport.toLowerCase()))
    );
  });

  const columns = [
    { header: "Name", accessorKey: "name" },
    { header: "Age", accessorKey: "age" },
    { header: "Gender", accessorKey: "gender" },
    { header: "Region", accessorKey: "region" },
    { header: "Sport", accessorKey: "sport_preference" },
    { header: "Score", accessorKey: "overall_fitness_score" },
    {
      header: "Status",
      accessorKey: "cheat_flag",
      cell: (info) => (info.getValue() ? "⚠️ Flagged" : "✔ Verified"),
    },
  ];

  const table = useReactTable({
    data: filteredUsers,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Athlete Dashboard
      </Typography>

      <Filters
        filters={filters}
        setFilters={setFilters}
        view={view}
        setView={setView}
        users={users}
      />

      {view === "table" ? (
        <UserTable table={table} filteredUsers={filteredUsers} />
      ) : (
        <Grid container spacing={3}>
          {filteredUsers.map((u) => (
            <Grid item xs={12} md={4} key={u.id}>
              <UserCard u={u} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
