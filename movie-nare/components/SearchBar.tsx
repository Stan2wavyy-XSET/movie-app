"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleClear = () => {
    setQuery("");
    router.push("/");
  };

  return (
    <div style={{ width: "100%", maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ display: "flex", gap: "8px" }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(e as any)}
          placeholder="Search for a movie..."
          style={{
            flex: 1,
            backgroundColor: "#0a1628",
            border: "1px solid #152844",
            borderRadius: "8px",
            padding: "12px 16px",
            color: "#ffffff",
            fontSize: "15px",
            outline: "none",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#00c896")}
          onBlur={(e) => (e.target.style.borderColor = "#152844")}
        />
        <button
          onClick={handleSearch}
          style={{
            backgroundColor: "#00c896",
            color: "#050d1f",
            border: "none",
            borderRadius: "8px",
            padding: "12px 24px",
            fontWeight: 700,
            fontSize: "14px",
            cursor: "pointer",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.backgroundColor = "#009e78")}
          onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.backgroundColor = "#00c896")}
        >
          Search
        </button>
        {query && (
          <button
            onClick={handleClear}
            style={{
              backgroundColor: "transparent",
              color: "#6b7280",
              border: "1px solid #152844",
              borderRadius: "8px",
              padding: "12px 16px",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}