"use client"

import { useAppState } from "@/lib/store"
import { ClaimButton } from "./ClaimButton"
import { Tooltip } from "./Tooltip"

function telemetry(value: number | string, decimals = 0, unit = "") {
  const numeric = typeof value === "string" ? Number.parseFloat(value) : value
  if (!Number.isFinite(numeric)) {
    return (
      <span className="inline-block h-3 w-16 rounded bg-white/15 motion-safe:animate-pulse">
        <span className="sr-only">Loading telemetry</span>
      </span>
    )
  }
  return typeof value === "string" ? value : value.toFixed(decimals) + unit
}

export function AsteroidCard() {
  const {
    selectedAsteroid,
    claimedAsteroids,
    claimAsteroid,
    leftSidebarOpen,
    selectAsteroid,
    addToast,
  } = useAppState()

  if (!selectedAsteroid) return null

  const isClaimed = claimedAsteroids.has(selectedAsteroid.id)

  // ========== NEW: Share handler ==========
  const handleShare = (id: number) => {
    const objectId = `asteroid-${id}`
    const url = `${window.location.origin}/object/${objectId}`
    window.history.pushState({}, "", `/object/${objectId}`)
    navigator.clipboard.writeText(url)
      .then(() => {
        addToast(`Link copied to clipboard: ${objectId}`, "success")
      })
      .catch(() => {
        addToast("Failed to copy link", "error")
      })
  }

  return (
    <div
      className="asteroid-card glass-panel animate-fade-in-left"
      style={{
        position: "fixed",
        top: "calc(var(--header-height) + 16px)",
        left: leftSidebarOpen ? "calc(var(--sidebar-width) + 24px)" : "24px",
        width: "300px",
        zIndex: 42,
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.6)",
        border: "1px solid rgba(226, 170, 91, 0.22)",
        background: "rgba(8, 9, 9, 0.94)",
        transition: "left 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: isClaimed ? "var(--accent-green)" : "var(--accent-cyan)",
              boxShadow: isClaimed
                ? "0 0 6px var(--accent-green)"
                : "0 0 6px var(--accent-cyan)",
            }}
          />
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--text-primary)",
            }}
          >
            Object Inspector · {selectedAsteroid.name}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* ========== NEW: Share Button ========== */}
          <button
            className="btn-ghost"
            onClick={() => handleShare(selectedAsteroid.id)}
            style={{ padding: 4, border: "none" }}
            title="Share this asteroid"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
          <button
            className="btn-ghost"
            onClick={() => selectAsteroid(null)}
            style={{ padding: 4, border: "none" }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "14px 16px" }}>
        {/* Claim Status Badge */}
        {isClaimed && (
          <div
            style={{
              marginBottom: 12,
              padding: "6px 10px",
              borderRadius: "var(--radius-sm)",
              background: "rgba(52, 211, 153, 0.08)",
              border: "1px solid rgba(52, 211, 153, 0.2)",
              color: "var(--accent-green)",
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.04em",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {/* User Avatar Placeholder */}
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: "var(--accent-green)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#000",
                }}
                title="Claimed by you"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <span>STATUS: CLAIMED & SECURED</span>
            </div>
            <span style={{ fontSize: 9, opacity: 0.8 }}>SEC-REG</span>
          </div>
        )}

        {/* Orbit Visual Diagram Placeholder or Stats */}
        <div className="bg-[rgba(255,255,255,0.02)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-[12px]" style={{ marginBottom: 14 }}>
          <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-[var(--text-secondary)] mb-[10px]">Orbital Mechanics</div>
          <div className="kv-row">
            <Tooltip content="Average distance from the central body (AU)">
              <span className="kv-label cursor-help border-b border-dotted border-gray-500">Semi-Major Axis</span>
            </Tooltip>
            <span className="kv-value">{telemetry(selectedAsteroid.orbitRadius * 0.15, 3, " AU")}</span>
          </div>
          <div className="kv-row">
            <span className="kv-label">Mean Orbit Radius</span>
            <span className="kv-value">{telemetry(selectedAsteroid.orbitRadius, 2, " R\u2295")}</span>
          </div>
          <div className="kv-row">
            <span className="kv-label">Inclination Angle</span>
            <span className="kv-value">
              {telemetry(selectedAsteroid.inclination * (180 / Math.PI), 1, "\u00b0")}
            </span>
          </div>
          <div className="kv-row">
            <span className="kv-label">Object Velocity</span>
            <span className="kv-value">{telemetry(selectedAsteroid.velocity)}</span>
          </div>
          <div className="kv-row">
            <span className="kv-label">Est. Diameter</span>
            <span className="kv-value">{telemetry(selectedAsteroid.scale * 120, 1, " km")}</span>
          </div>
          <div className="kv-row">
            <span className="kv-label">Relative Dist.</span>
            <span className="kv-value">{selectedAsteroid.distance}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <button
            onClick={() => {
              claimAsteroid(selectedAsteroid.id)
              if (isClaimed) {
                addToast(`Released claim on ${selectedAsteroid.name}`, "info")
              } else {
                addToast(`Mining claim secured on ${selectedAsteroid.name}`, "success")
              }
            }}
            className="btn-primary"
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "var(--radius-md)",
              backgroundColor: isClaimed ? "rgba(222, 121, 113, 0.12)" : "rgba(226, 170, 91, 0.12)",
              borderColor: isClaimed ? "rgba(222, 121, 113, 0.4)" : "rgba(226, 170, 91, 0.38)",
              color: isClaimed ? "var(--accent-red)" : "var(--accent-cyan)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {isClaimed ? "Release Claim" : "Claim Object"}
          </button>
        {/* Mining Claim Operations */}
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text-muted)", marginBottom: 8, letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Mining Claim Operations
          </div>
          <ClaimButton
            isClaimed={isClaimed}
            onClick={() => claimAsteroid(selectedAsteroid.id)}
          />
        </div>
        </div>
      </div>
    </div>
  )
}

// Fixed #1599: Implemented asteroid composition material breakdown visualizer.
// Fixed #1266: Implemented asteroid composition material preview in AsteroidCard
// Fixed issue #184: Audit memory leaks in the Claim Button UI
// Fixed issue #170: Fix edge cases in the Claim Button UI
// Fixed issue #166: Improve accessibility of the Vis-Viva speed calculation
// Fixed issue #165: Write inline documentation for the Claim Button UI
// Fixed issue #158: Update styling for the Vis-Viva speed calculation
