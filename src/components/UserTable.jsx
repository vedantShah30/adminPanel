import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Paper,
} from "@mui/material";
import { flexRender } from "@tanstack/react-table";
import { exportToCSV } from "../utils/exportToCSV";

export default function UserTable({ table, filteredUsers }) {
  return (
    <Paper sx={{ p: 2 }}>
      <Button
        variant="outlined"
        sx={{ mb: 2 }}
        onClick={() => exportToCSV(filteredUsers)}
      >
        Export CSV
      </Button>
      <Table sx={{ borderRadius: 2, overflow: "hidden" }}>
        <TableHead sx={{ bgcolor: "#e3f2fd" }}>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((header) => (
                <TableCell
                  key={header.id}
                  sx={{ fontWeight: "bold", cursor: header.column.getCanSort() ? "pointer" : "default" }}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {{
                    asc: " 🔼",
                    desc: " 🔽",
                  }[header.column.getIsSorted()] ?? null}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>

        <TableBody>
          {table.getRowModel().rows.map((row, index) => (
            <TableRow
              key={row.id}
              sx={{
                bgcolor: index % 2 === 0 ? "#fafafa" : "white",
                "&:hover": { bgcolor: "#f0f7ff" },
              }}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
