"use client"

import { useEffect, useState } from "react"
import { Appointment, mockAppointments } from "@/lib/mock-data/appointments"

const KEY = "hms_appointments"

export function useAppointments() {
  const [appointments, setAppointmentsState] = useState<Appointment[]>(mockAppointments)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (stored) {
        setAppointmentsState(JSON.parse(stored))
      } else {
        localStorage.setItem(KEY, JSON.stringify(mockAppointments))
      }
    } catch {}
  }, [])

  function setAppointments(updater: Appointment[] | ((prev: Appointment[]) => Appointment[])) {
    setAppointmentsState((prev) => {
      const next = typeof updater === "function" ? (updater as (p: Appointment[]) => Appointment[])(prev) : updater
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  return { appointments, setAppointments }
}
