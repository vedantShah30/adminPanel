import React, { useState, useEffect } from "react";
import usersData from "../dummy.json";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  Grid,
  Box,
  FormControl,
  InputLabel,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

// CSV Export Helper
const exportToCSV = (data) => {
  if (!data.length) return;
  const headers = Object.keys(data[0]).join(",");
  const rows = data
    .map((row) =>
      Object.values(row)
        .map((val) => `"${val}"`)
        .join(",")
    )
    .join("\n");
  const csv = [headers, rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "shortlist.csv";
  link.click();
};

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({
    threshold: 0,
    gender: "All",
    region: "All",
    flagged: "All",
  });
  const [view, setView] = useState("card");

  useEffect(() => {
    setUsers(usersData);
  }, []);

  const filteredUsers = users.filter((u) => {
    return (
      u.overall_fitness_score >= filters.threshold &&
      (filters.gender === "All" || u.gender === filters.gender) &&
      (filters.region === "All" || u.region === filters.region) &&
      (filters.flagged === "All" ||
        (filters.flagged === "Flagged" && u.cheat_flag) ||
        (filters.flagged === "Verified" && !u.cheat_flag))
    );
  });

  // React Table config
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

      {/* Filters */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            type="number"
            label="Min Score"
            value={filters.threshold}
            onChange={(e) =>
              setFilters({ ...filters, threshold: Number(e.target.value) })
            }
          />
        </Grid>

        <Grid item xs={12} md={2}>
          <FormControl fullWidth>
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

        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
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

        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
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

        <Grid item xs={12} md={2} display="flex" alignItems="center">
          <Button
            variant="contained"
            onClick={() => setView(view === "card" ? "table" : "card")}
            fullWidth
          >
            Switch to {view === "card" ? "Table" : "Card"} View
          </Button>
        </Grid>
      </Grid>

      {/* Table View */}
      {view === "table" && (
        <Paper sx={{ p: 2 }}>
          <Button
            variant="outlined"
            sx={{ mb: 2 }}
            onClick={() => exportToCSV(filteredUsers)}
          >
            Export CSV
          </Button>
          <Table>
            <TableHead>
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id}>
                  {hg.headers.map((header) => (
                    <TableCell key={header.id}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}

      {/* Card View */}
      {view === "card" && (
        <Grid container spacing={3}>
          {filteredUsers.map((u) => (
            <Grid item xs={12} md={4} key={u.id}>
              <Card>
                <CardHeader title={u.name} />
                <CardContent>
                  <Typography variant="body2">
                    {u.age} yrs | {u.gender} | {u.region}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Sport: {u.sport_preference}
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 1 }}>
                    Score: {u.overall_fitness_score}
                  </Typography>

                  <Box mt={1}>
                    <Typography variant="subtitle2">Explainability:</Typography>
                    <ul>
                      <li>{u.explainability.angles}</li>
                      <li>{u.explainability.timings}</li>
                      <li>{u.explainability.reps} reps</li>
                    </ul>
                  </Box>

                  <Typography
                    sx={{ mt: 1, fontWeight: "bold" }}
                    color={u.cheat_flag ? "error" : "success.main"}
                  >
                    {u.cheat_flag
                      ? "⚠️ Flagged (Suspected Cheat)"
                      : "✔ Verified"}
                  </Typography>

                  {/* Trend Chart */}
                  <Box mt={2} height={150}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={u.improvement_trend.map((val, i) => ({
                          attempt: i + 1,
                          score: val,
                        }))}
                      >
                        <Line type="monotone" dataKey="score" stroke="#1976d2" />
                        <CartesianGrid stroke="#ccc" />
                        <XAxis dataKey="attempt" />
                        <YAxis />
                        <Tooltip />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
