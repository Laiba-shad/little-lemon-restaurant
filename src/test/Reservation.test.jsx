import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Reservation from '../pages/Reservation'

const renderWithRouter = (component) => {
  return render(
    <MemoryRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>{component}</MemoryRouter>,
  )
}

const getFutureDate = () => {
  const date = new Date()
  date.setDate(date.getDate() + 7)
  return date.toISOString().split('T')[0]
}

describe('Reservation Form', () => {
  test('renders reservation form with all fields', () => {
    renderWithRouter(<Reservation />)

    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument()
  })

  test('shows validation errors when submitting an empty form', () => {
    renderWithRouter(<Reservation />)

    fireEvent.click(screen.getByRole('button', { name: /reserve table/i }))

    expect(screen.getByText(/first name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/last name is required/i)).toBeInTheDocument()
    expect(screen.getByText(/email is required/i)).toBeInTheDocument()
  })

  test('validates email format', () => {
    renderWithRouter(<Reservation />)

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'invalid-email' } })
    fireEvent.click(screen.getByRole('button', { name: /reserve table/i }))

    expect(screen.getByText(/email is invalid/i)).toBeInTheDocument()
  })

  test('allows successful form submission', () => {
    renderWithRouter(<Reservation />)

    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: 'John' } })
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: 'Doe' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } })
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: '1234567890' } })
    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: getFutureDate() } })
    fireEvent.change(screen.getByLabelText(/time/i), { target: { value: '18:00' } })

    fireEvent.click(screen.getByRole('button', { name: /reserve table/i }))

    expect(screen.getByText(/processing your reservation/i)).toBeInTheDocument()
  })
})
