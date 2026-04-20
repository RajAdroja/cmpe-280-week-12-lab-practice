import * as React from 'react';
import { Table, Typography, Badge, Tag } from 'antd';

type Row = { key: string; name: string; role: string; score: number };

const data: Row[] = [
  { key: '1', name: 'Alice', role: 'Engineer', score: 92 },
  { key: '2', name: 'Bob', role: 'PM', score: 81 },
  { key: '3', name: 'Carlos', role: 'Designer', score: 88 },
  { key: '4', name: 'Diana', role: 'Engineer', score: 95 },
  { key: '5', name: 'Ethan', role: 'QA', score: 74 },
  { key: '6', name: 'Fiona', role: 'Designer', score: 91 },
];

const roleFilters = ['Designer', 'Engineer', 'PM', 'QA'].map((r) => ({ text: r, value: r }));

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    sorter: (a: Row, b: Row) => a.name.localeCompare(b.name),
  },
  {
    title: 'Role',
    dataIndex: 'role',
    key: 'role',
    filters: roleFilters,
    onFilter: (value: React.Key | boolean, record: Row) => record.role === value,
    render: (role: string) => <Tag color="blue">{role}</Tag>,
  },
  {
    title: 'Score',
    dataIndex: 'score',
    key: 'score',
    sorter: (a: Row, b: Row) => a.score - b.score,
    align: 'right' as const,
    // Stretch Goal C: badge for scores > 90
    render: (score: number) =>
      score > 90 ? (
        <Badge count={score} color="#52c41a" overflowCount={999} />
      ) : (
        <span style={{ color: score < 80 ? '#cf1322' : '#595959' }}>{score}</span>
      ),
  },
];

export default function TableDemoAntD() {
  return (
    <div style={{ maxWidth: 800, margin: '24px auto' }}>
      <Typography.Title level={4} style={{ margin: '16px 0' }}>
        Team Scores (AntD)
      </Typography.Title>
      <Typography.Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
        🟢 Green badge = score &gt; 90 | Filter by role | Click column headers to sort
      </Typography.Text>
      <Table<Row>
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 5, showSizeChanger: false }}
      />
    </div>
  );
}

