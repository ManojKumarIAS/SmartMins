import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        minHeight: "100vh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1>Welcome to SmartMins</h1>
      <p>Smart Mins FE build with Next.js for Teams</p>
      <Link
        href="/dashboard"
        style={{
          marginTop: "1.5rem",
          color: "#0070f3",
          textDecoration: "underline",
        }}
      >
        Go to Dashboard
      </Link>
    </main>
  );
}
