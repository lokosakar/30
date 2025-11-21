"use client";

import Link from "next/link";
import { Button, Card } from "antd";

export default function HomePage() {
  return (
    <div
      style={{
        padding: 40,
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card style={{ padding: 24, width: 420 }}>
        <h2 style={{ textAlign: "center" }}>Assignment 30 – Dynamic Routing</h2>

        <p style={{ textAlign: "center", opacity: 0.7 }}>
          Click below to open the Students List.
        </p>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <Link href="/students">
            <Button type="primary">Go to Students</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
