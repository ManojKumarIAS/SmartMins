import Link from "next/link";
import styles from "@/components/Button.module.css";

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
      <Link href="/dashboard" className={styles.ctaButton}>
        Go to Dashboard
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </Link>
    </main>
  );
}
