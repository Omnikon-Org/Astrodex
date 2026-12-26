import { act, renderHook } from "@testing-library/react"
import { expect, it } from "vitest"
import { AppProvider, useAppState } from "./store"

it("ignores decay while paused and resumes without applying missed decay", () => {
  const { result } = renderHook(useAppState, { wrapper: AppProvider })
  const initial = result.current.satAltitude
  act(() => result.current.toggleSimulation())
  act(() => result.current.decayAltitude(2))
  expect(result.current.satAltitude).toBe(initial)
  act(() => result.current.toggleSimulation())
  act(() => result.current.decayAltitude(1))
  expect(result.current.satAltitude).toBe(initial - 1)
})
