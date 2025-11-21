"use client";

import { Breadcrumb, Button, Card } from "antd";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function StudentDetail({ params }) {
  const { id } = params;
  const router = useRouter();

  return (
    <div style={{ padding: 40 }}>
     
      <Breadcrumb
        items={[
          { title: <Link href="/">Home</Link> },
          { title: <Link href="/students">Students</Link> },
          { title: "Detail" },
        ]}
      />

      <Button style={{ marginTop: 20, marginBottom: 20 }} onClick={() => router.back()}>
        ← Back
      </Button>

      <Card title={`Student Detail – ID: ${id}`} style={{ width: "100%" }}>
        <p>This is the detail page for student:</p>
        <p>
          <b>ID:</b> {id}
        </p>
        <p>(You can style this more if you want!)</p>
      </Card>
    </div>
  );
}
