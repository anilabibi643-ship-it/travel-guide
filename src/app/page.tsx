"use client";

import { useState } from "react";

type City = {
  id: number;
  name: string;
  country: string;
  description: string;
};

const cities: City[] = [
  {
    id: 1,
    name: "Paris",
    country: "France",
    description: "The city of lights, famous for the Eiffel Tower and art museums.",
  },
  {
    id: 2,
    name: "Tokyo",
    country: "Japan",
    description: "A vibrant city blending modern technology with traditional culture.",
  },
  {
    id: 3,
    name: "Istanbul",
    country: "Turkey",
    description: "A historic city where East meets West with beautiful mosques and bazaars.",
  },
  {
    id: 4,
    name: "Dubai",
    country: "UAE",
    description: "Known for luxury shopping, ultramodern architecture, and lively nightlife.",
  },
];

export default function TravelGuide() {
  const [search, setSearch] = useState("");

  const filteredCities = cities.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          border: "4px solid #0d6efd",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "#0d6efd",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          🌍 Travel Guide
        </h1>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "2px solid #0d6efd",
            marginBottom: "20px",
          }}
        />

        {/* City Cards */}
        {filteredCities.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "16px",
            }}
          >
            {filteredCities.map((city) => (
              <div
                key={city.id}
                style={{
                  padding: "20px",
                  background: "#f1f5f9",
                  borderRadius: "10px",
                  border: "2px solid #0d6efd",
                }}
              >
                <h2
                  style={{
                    fontSize: "20px",
                    margin: "0 0 8px 0",
                    color: "#0d6efd",
                  }}
                >
                  {city.name}, {city.country}
                </h2>
                <p style={{ margin: 0 }}>{city.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#64748b" }}>
            No cities found.
          </p>
        )}
      </section>
    </main>
  );
}
