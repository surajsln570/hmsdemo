"use client"

import { useEffect, useState } from "react"
import { LabTest, mockLabTests } from "@/lib/mock-data/lab-technician-dashboard"

const KEY = "hms_lab_tests"

export function useLabTests() {
  const [labTests, setLabTestsState] = useState<LabTest[]>(mockLabTests)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (stored) {
        setLabTestsState(JSON.parse(stored))
      } else {
        localStorage.setItem(KEY, JSON.stringify(mockLabTests))
      }
    } catch {}
  }, [])

  function setLabTests(updater: LabTest[] | ((prev: LabTest[]) => LabTest[])) {
    setLabTestsState((prev) => {
      const next = typeof updater === "function" ? (updater as (p: LabTest[]) => LabTest[])(prev) : updater
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  return { labTests, setLabTests }
}
