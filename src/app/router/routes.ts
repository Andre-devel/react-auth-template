export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  ADMIN: '/admin',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
