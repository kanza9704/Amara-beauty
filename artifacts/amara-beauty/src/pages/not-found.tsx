import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div style={{
      minHeight: "80vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "80px 24px",
      background: "#fff",
    }}>
      <p style={{
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "#c9a84c",
        margin: "0 0 16px",
      }}>
        {t("error404")}
      </p>

      <h1 style={{
        fontSize: "clamp(80px, 14vw, 160px)",
        fontWeight: 300,
        fontFamily: "Georgia, serif",
        color: "#f0f0f0",
        lineHeight: 1,
        margin: "0 0 8px",
        letterSpacing: "-0.02em",
      }}>
        404
      </h1>

      <h2 style={{
        fontSize: "clamp(20px, 3vw, 28px)",
        fontWeight: 400,
        fontFamily: "Georgia, serif",
        color: "#1a1a1a",
        margin: "0 0 16px",
      }}>
        {t("pageNotFound")}
      </h2>

      <p style={{
        fontSize: "14px",
        color: "#888",
        lineHeight: 1.7,
        maxWidth: "360px",
        margin: "0 0 40px",
      }}>
        {t("pageNotFoundDesc")}
      </p>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/shop"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#1a1a1a",
            color: "#fff",
            padding: "14px 28px",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          {t("continueShopping")} <ArrowRight style={{ width: "13px", height: "13px" }} />
        </Link>
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#fff",
            color: "#1a1a1a",
            padding: "14px 28px",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            border: "1px solid #1a1a1a",
          }}
        >
          {t("goHome")}
        </Link>
      </div>

      <div style={{
        marginTop: "64px",
        display: "flex",
        gap: "24px",
        flexWrap: "wrap",
        justifyContent: "center",
      }}>
        {[
          { labelKey: "newArrivals" as const, href: "/new-arrivals" },
          { labelKey: "bestSellers" as const, href: "/best-sellers" },
          { labelKey: "makeup" as const, href: "/shop?category=Makeup" },
          { labelKey: "skincare" as const, href: "/shop?category=Skincare" },
          { labelKey: "fragrance" as const, href: "/shop?category=Perfume" },
        ].map((link) => (
          <Link
            key={link.labelKey}
            href={link.href}
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#888",
              textDecoration: "none",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              borderBottom: "1px solid transparent",
              paddingBottom: "2px",
              transition: "color 0.15s, border-color 0.15s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "#1a1a1a";
              el.style.borderColor = "#1a1a1a";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.color = "#888";
              el.style.borderColor = "transparent";
            }}
          >
            {t(link.labelKey)}
          </Link>
        ))}
      </div>
    </div>
  );
}
