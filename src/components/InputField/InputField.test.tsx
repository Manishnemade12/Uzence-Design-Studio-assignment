import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import InputField from './InputField'

describe('InputField', () => {
  it('renders label and helper text', () => {
    render(<InputField label="Full name" helperText="help" value="" onChange={() => {}} />)
    expect(screen.getByLabelText('Full name')).toBeInTheDocument()
    expect(screen.getByText('help')).toBeInTheDocument()
  })

  it('calls onChange when typing', () => {
    const handle = vi.fn()
    render(<InputField label="Email" value="" onChange={handle} />)
    const el = screen.getByLabelText('Email') as HTMLInputElement
    fireEvent.change(el, { target: { value: 'a' } })
    expect(handle).toHaveBeenCalled()
  })

  it('shows error message when invalid', () => {
    render(<InputField label="Email" value="x" invalid errorMessage="Invalid email" onChange={() => {}} />)
    expect(screen.getByText('Invalid email')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
  })

  it('clears input when clear button clicked', () => {
    const handle = vi.fn()
    render(<InputField label="Name" value="abc" clearable onChange={handle} />)
    fireEvent.click(screen.getByLabelText('Clear input'))
    expect(handle).toHaveBeenCalled()
  })

  it('toggles password visibility', () => {
    render(<InputField label="Password" type="password" showPasswordToggle value="123" onChange={() => {}} />)
    const input = screen.getByLabelText('Password') as HTMLInputElement
    expect(input.type).toBe('password')
    fireEvent.click(screen.getByRole('button', { name: /Show password/i }))
    expect(input.type).toBe('text')
  })

  it('renders loading spinner', () => {
    render(<InputField label="Search" loading value="" onChange={() => {}} />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('shows character counter when maxLength is set', () => {
    render(<InputField label="Bio" value="abc" maxLength={10} onChange={() => {}} />)
    expect(screen.getByText('3/10')).toBeInTheDocument()
  })
})
