import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import AuthPage from './AuthPage'

describe('AuthPage', () => {
  it('switches between sign in and create account views', async () => {
    render(<AuthPage />)

    expect(screen.getByRole('heading', { name: /one-screen auth starter/i })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /^sign in$/i }).length).toBeGreaterThan(0)

    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /create account/i }))

    expect(screen.getByRole('heading', { name: /^create account$/i })).toBeInTheDocument()
  })
})
