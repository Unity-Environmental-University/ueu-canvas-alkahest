/**
 * Course operations. Just the verbs you need.
 */

import type { CourseData } from "./types.js"
import { fetchJson, fetchAllPages, type FetchConfig } from "./fetch.js"

export async function searchCourses(
  accountId: number,
  query: string,
  config?: FetchConfig,
): Promise<CourseData[]> {
  const params = new URLSearchParams({ search_term: query })
  return fetchAllPages<CourseData>(
    `/api/v1/accounts/${accountId}/courses?${params}`,
    config,
  )
}

export async function getCourse(
  courseId: number,
  config?: FetchConfig,
): Promise<CourseData> {
  return fetchJson<CourseData>(`/api/v1/courses/${courseId}`, config)
}
