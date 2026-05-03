"use client";
import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="border-b" style={{ borderColor: 'rgba(0,0,0,0.04)', backgroundColor: 'var(--brand-background)' }}>
      <NavBar />
    </header>
  );
}
