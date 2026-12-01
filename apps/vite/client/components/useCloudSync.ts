import { useEffect, useRef, useState } from "react"
import { useAuth } from "../lib/auth"
import { useCarbon, type Entry } from "../lib/carbon"
import { usePoints, type PointsSnapshot } from "../lib/points"
import { supabase } from "../lib/supabase"
import { useOnline } from "../lib/useOnline"

export type SyncState = "off" | "loading" | "saving" | "saved" | "error" | "offline"

/**
 * Keeps the signed-in user's logs and challenge points in the Supabase `user_data` table.
 * Loads once after sign-in, then saves changes (debounced).
 */
export function useCloudSync() {
  const { user } = useAuth()
  const { entries, replaceEntries } = useCarbon()
  const { saved, restore } = usePoints()
  const [state, setState] = useState<SyncState>("off")
  const online = useOnline()
  const loadedFor = useRef<string | null>(null)

  const cloudUser = supabase && user && !user.guest ? user : null

  useEffect(() => {
    if (!cloudUser || !supabase) {
      loadedFor.current = null
      setState("off")
      return
    }
    if (loadedFor.current === cloudUser.id) return
    if (!online) {
      setState("offline")
      return
    }
    setState("loading")
    supabase
      .from("user_data")
      .select("entries, points")
      .eq("user_id", cloudUser.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) {
          setState("error")
          return
        }
        if (data) {
          if (Array.isArray(data.entries)) replaceEntries(data.entries as Entry[])
          if (data.points) restore(data.points as PointsSnapshot)
        }
        loadedFor.current = cloudUser.id
        setState("saved")
      })
  }, [cloudUser, replaceEntries, restore, online])

  useEffect(() => {
    if (!cloudUser || !supabase || loadedFor.current !== cloudUser.id) return
    if (!online) {
      // Changes stay on the device and are uploaded as soon as the connection is back.
      setState("offline")
      return
    }
    setState("saving")
    const t = setTimeout(() => {
      supabase!
        .from("user_data")
        .upsert({ user_id: cloudUser.id, entries, points: saved, updated_at: new Date().toISOString() })
        .then(({ error }) => setState(error ? "error" : "saved"))
    }, 1200)
    return () => clearTimeout(t)
  }, [entries, saved, cloudUser, online])

  return state
}
