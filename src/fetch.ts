/**
 * Canvas API fetch primitives.
 *
 * Handles pagination (Link header), auth (cookie or token),
 * and nothing else. No god objects. No Redux.
 */

export interface FetchConfig {
  baseUrl?: string
  token?: string
}

function headers(config?: FetchConfig): HeadersInit {
  const h: Record<string, string> = { "Accept": "application/json" }
  if (config?.token) h["Authorization"] = `Bearer ${config.token}`
  return h
}

function base(config?: FetchConfig): string {
  return config?.baseUrl?.replace(/\/$/, "") ?? ""
}

export async function fetchJson<T>(path: string, config?: FetchConfig): Promise<T> {
  const res = await fetch(`${base(config)}${path}`, { headers: headers(config) })
  if (!res.ok) throw new Error(`Canvas API ${res.status}: ${path}`)
  return res.json()
}

export async function fetchAllPages<T>(path: string, config?: FetchConfig): Promise<T[]> {
  const all: T[] = []
  let url: string | null = `${base(config)}${path}`

  while (url) {
    const res = await fetch(url, { headers: headers(config) })
    if (!res.ok) throw new Error(`Canvas API ${res.status}: ${url}`)
    const data: T[] = await res.json()
    all.push(...data)

    const link = res.headers.get("Link")
    const next = link?.match(/<([^>]+)>;\s*rel="next"/)
    url = next?.[1] ?? null
  }

  return all
}
