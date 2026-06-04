import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Home from './page'

describe('Home', () => {
  it('renders splash page', () => {
    render(<Home />)
    expect(screen.getByText('منصة جمن العقارية')).toBeInTheDocument()
  })
})
