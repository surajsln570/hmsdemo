"use client"

import { useEffect, useState } from "react"
import { Invoice, mockInvoices } from "@/lib/mock-data/billing"

const KEY = "hms_invoices"

export function useInvoices() {
  const [invoices, setInvoicesState] = useState<Invoice[]>(mockInvoices)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (stored) {
        setInvoicesState(JSON.parse(stored))
      } else {
        localStorage.setItem(KEY, JSON.stringify(mockInvoices))
      }
    } catch {}
  }, [])

  function setInvoices(updater: Invoice[] | ((prev: Invoice[]) => Invoice[])) {
    setInvoicesState((prev) => {
      const next = typeof updater === "function" ? (updater as (p: Invoice[]) => Invoice[])(prev) : updater
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }

  return { invoices, setInvoices }
}
