"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <h3>
        TaskFlow
      </h3>

      <p>
        Stay organized. Stay focused.
      </p>

      <p>
        © {year} TaskFlow
      </p>

    </footer>
  );
}