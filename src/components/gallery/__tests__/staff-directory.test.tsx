import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { staff } from '@/data/staff'
import { StaffDirectory } from '../staff-directory'

describe('StaffDirectory', () => {
  it('shows one card per staff member', () => {
    render(<StaffDirectory />)
    expect(screen.getAllByRole('button')).toHaveLength(staff.length)
  })

  it('opens and closes the photo of the selected person', async () => {
    const user = userEvent.setup()
    render(<StaffDirectory />)

    await user.click(screen.getByRole('button', { name: /fondoh/i }))
    const dialog = screen.getByRole('dialog', { name: staff[0].name })
    expect(within(dialog).getByText(staff[0].role)).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
