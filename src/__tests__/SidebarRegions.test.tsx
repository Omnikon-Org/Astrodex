import { render, screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { AppProvider } from "../lib/store"
import { LeftSidebar } from "../components/LeftSidebar"
import { RightSidebar } from "../components/RightSidebar"

it("distinguishes both sidebar regions by their visible headings", () => {
  render(<AppProvider><LeftSidebar /><RightSidebar /></AppProvider>)
  expect(screen.getByRole("region", { name: "Object Catalog" })).toBeTruthy()
  expect(screen.getByRole("region", { name: "Satellite Systems" })).toBeTruthy()
})
