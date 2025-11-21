import "./globals.css";
import "antd/dist/reset.css";

export const metadata = {
  title: "Assignment 30 – Dynamic Routing",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#f5f5f5",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ flex: 1 }}>{children}</div>

        <footer
          style={{
            textAlign: "center",
            padding: 16,
            background: "white",
            borderTop: "1px solid #eaeaea",
          }}
        >
          Assignment 30 © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
