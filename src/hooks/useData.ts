"use client"

import { useState, useEffect } from "react"

export function useData<T>(url: string, fallback: T): T {
  const [data, setData] = useState<T>(fallback)

  useEffect(() => {
    let cancelled = false
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error('API error')
        return r.json()
      })
      .then((res) => {
        if (cancelled) return
        if (res === null || res === undefined) return
        if (Array.isArray(res) && res.length > 0) setData(res as unknown as T)
        else if (!Array.isArray(res) && typeof res === "object" && Object.keys(res).length > 0) setData(res as T)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [url])

  return data
}
