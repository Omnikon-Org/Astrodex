// @vitest-environment jsdom
import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach } from "vitest"
import { AsteroidCard } from "../AsteroidCard"

// Mock the global store
const mockUseAppState = vi.fn()
vi.mock("@/lib/store", () => ({
  useAppState: () => mockUseAppState(),
}))

describe("AsteroidCard", () => {
  afterEach(cleanup)

  it("does not render when no asteroid is selected", () => {
    mockUseAppState.mockReturnValue({
      selectedAsteroid: null,
    })
    const { container } = render(<AsteroidCard />)
    expect(container.firstChild).toBeNull()
  })

  it("replaces incomplete telemetry with formatted values once ready", () => {
    const asteroid = { id: 1, name: "Ceres", velocity: "NaN km/s", inclination: 0, scale: 1 }
    const state = { selectedAsteroid: asteroid, claimedAsteroids: new Set(), leftSidebarOpen: false }
    mockUseAppState.mockReturnValue(state)
    const { container, rerender } = render(<AsteroidCard />)
    expect(container.textContent).not.toContain("NaN")
    expect(screen.getAllByText("Loading telemetry")).toHaveLength(3)
    mockUseAppState.mockReturnValue({
      ...state, selectedAsteroid: { ...asteroid, velocity: "10 km/s", orbitRadius: 2 },
    })
    rerender(<AsteroidCard />)
    expect(screen.getByText("10 km/s")).toBeTruthy()
    expect(screen.getByText("0.300 AU")).toBeTruthy()
    expect(screen.queryByText("Loading telemetry")).toBeNull()
  })

  it("renders the asteroid details when one is selected", () => {
    mockUseAppState.mockReturnValue({
      selectedAsteroid: { id: 1, name: "Ceres", isDebris: false, velocity: "10 km/s", size: 100, mass: 50, orbitRadius: 2, eccentricity: 0, inclination: 0, argPeriapsis: 0, meanAnomaly0: 0 },
      claimedAsteroids: new Set(),
      leftSidebarOpen: false,
    })
    render(<AsteroidCard />)
    expect(screen.getByText(/Ceres/)).toBeTruthy()
    expect(screen.getByText("Object Velocity")).toBeTruthy()
  })

  it("calls claimAsteroid when the claim button is clicked", () => {
    const mockClaimAsteroid = vi.fn()
    mockUseAppState.mockReturnValue({
      selectedAsteroid: { id: 1, name: "Ceres", isDebris: false, velocity: "10 km/s", size: 100, mass: 50, orbitRadius: 2, eccentricity: 0, inclination: 0, argPeriapsis: 0, meanAnomaly0: 0 },
      claimedAsteroids: new Set(),
      leftSidebarOpen: false,
      claimAsteroid: mockClaimAsteroid,
    })
    render(<AsteroidCard />)
    const button = screen.getByText("File Mining Claim")
    fireEvent.click(button)
    expect(mockClaimAsteroid).toHaveBeenCalledWith(1)
  })
})
