import * as React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';

type Row = { name: string; role: string; score: number };

const rows: Row[] = [
  { name: 'Alice', role: 'Engineer', score: 92 },
  { name: 'Bob', role: 'PM', score: 81 },
  { name: 'Carlos', role: 'Designer', score: 88 },
];

export default function TableDemoMUI() {
  return (
    <TableContainer component={Paper} sx={{ maxWidth: 720, m: '24px auto' }}>
      <Typography variant="h6" sx={{ p: 2 }}>
        Team Scores (MUI)
      </Typography>
      <Table aria-label="team scores">
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Role</TableCell>
            <TableCell align="right">Score</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.name}>
              <TableCell>{r.name}</TableCell>
              <TableCell>{r.role}</TableCell>
              <TableCell align="right">{r.score}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
