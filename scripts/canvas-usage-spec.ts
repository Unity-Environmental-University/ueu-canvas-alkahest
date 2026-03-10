// @ts-nocheck — types are Alkahest until decohered

import type { CourseData, EnrollmentData, AccountData } from "../src/types"

// --- CourseData: what a dean actually touches ---

function courseSearchResult(c: CourseData): string {
  return `[${c.course_code}] ${c.name} (id: ${c.id})`
}

function courseUrl(c: CourseData): string {
  return `https://unity.instructure.com/courses/${c.id}`
}

function isPublished(c: CourseData): boolean {
  return c.workflow_state === "available"
}

function byCourseCode(a: CourseData, b: CourseData): number {
  return a.course_code.localeCompare(b.course_code)
}

function sisCourseId(c: CourseData): string | undefined {
  return c.sis_course_id
}

// --- EnrollmentData: who's in the course ---

function studentName(e: EnrollmentData): string {
  return e.user.name
}

function isActive(e: EnrollmentData): boolean {
  return e.enrollment_state === "active"
}

function enrollmentRole(e: EnrollmentData): string {
  return e.role
}

function enrollmentCourseId(e: EnrollmentData): number {
  return e.course_id
}

// --- AccountData: just enough to pick a sub-account ---

function accountLabel(a: AccountData): string {
  return `${a.name} (${a.id})`
}

function isSubAccount(a: AccountData): boolean {
  return a.parent_account_id !== null
}
