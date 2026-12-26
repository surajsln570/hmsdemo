"use client"

import { useEffect, useState } from "react"
import { Staff, mockStaff } from "@/lib/mock-data/staff"

const KEY = "hms_staff"

export function useStaff() {
  const [staff, setStaffState] = useState<Staff[]>(mockStaff)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (stored) {
        setStaffState(JSON.parse(stored))
      } else {
        localStorage.setItem(KEY, JSON.stringify(mockStaff))
      }
    } catch {}
  }, [])

  function setStaff(updater: Staff[] | ((prev: Staff[]) => Staff[])) {
    setStaffState((prev) => {
      const next = typeof updater === "function" ? (updater as (p: Staff[]) => Staff[])(prev) : updater
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  return { staff, setStaff }
}
