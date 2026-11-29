import React from "react";
import { Navbar } from "../components/common/Navbar.jsx";
import { HeroSection } from "../components/landing/HeroSection.jsx";
import { AuthSection } from "../components/auth/AuthSection.jsx";
import { Footer } from "../components/common/Footer.jsx";

export function LandingPage({
  isDark,
  onToggleTheme,
  onLogin,
  onRegister,
  authStatusMessage,
  authStatusType,
  isAuthLoading
}) {
  return (
    <div className="public-shell">
      <Navbar isDark={isDark} onToggleTheme={onToggleTheme} />
      <main>
        <HeroSection />
        <AuthSection
          onLogin={onLogin}
          onRegister={onRegister}
          statusMessage={authStatusMessage}
          statusType={authStatusType}
          isLoading={isAuthLoading}
        />
      </main>
      <Footer />
    </div>
  );
}
