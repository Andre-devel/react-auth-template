import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
})
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routeConfig } from '../router'

function renderAtPath(path: string) {
  const router = createMemoryRouter(routeConfig, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

describe('Router', () => {
  it('renders login page at /login', async () => {
    renderAtPath('/login')
    expect(await screen.findByRole('heading', { name: /sign in/i })).toBeTruthy()
  })

  it('renders register page at /register', async () => {
    renderAtPath('/register')
    expect(await screen.findByRole('heading', { name: /create account/i })).toBeTruthy()
  })

  it('renders dashboard page at /dashboard', async () => {
    renderAtPath('/dashboard')
    expect(await screen.findByRole('heading', { name: /dashboard/i })).toBeTruthy()
  })

  it('renders 404 page for unknown routes', async () => {
    renderAtPath('/unknown-route')
    expect(await screen.findByRole('heading', { name: '404' })).toBeTruthy()
  })

  it('redirects root / to the login page', async () => {
    renderAtPath('/')
    expect(await screen.findByRole('heading', { name: /sign in/i })).toBeTruthy()
  })
})
