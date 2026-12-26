"use client"

import { useEffect, useState } from "react"
import { Patient, mockPatients } from "@/lib/mock-data/patients"

const KEY = "hms_patients"

export function usePatients() {
  const [patients, setPatientsState] = useState<Patient[]>(mockPatients)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (stored) {
        setPatientsState(JSON.parse(stored))
      } else {
        localStorage.setItem(KEY, JSON.stringify(mockPatients))
      }
    } catch {}
  }, [])

  function setPatients(updater: Patient[] | ((prev: Patient[]) => Patient[])) {
    setPatientsState((prev) => {
      const next = typeof updater === "function" ? (updater as (p: Patient[]) => Patient[])(prev) : updater
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  return { patients, setPatients }
}
