"use client";

import Link from "next/link";
import { List, Card } from "antd";

const students = [
  { id: 1, name: "Lionel" },
  { id: 2, name: "Maya" },
  { id: 3, name: "Daniel" },
];

export default function StudentsPage() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Students</h1>

      <Card>
        <List
          dataSource={students}
          renderItem={(student) => (
            <List.Item>
              <Link href={`/students/${student.id}`}>
                View Detail – {student.name}
              </Link>
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}
