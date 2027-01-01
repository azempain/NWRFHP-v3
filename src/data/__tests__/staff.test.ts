import { existsSync } from 'fs'
import { join } from 'path'
import { staff, staffGroups } from '../staff'
import { committeeHead, committeeMembers } from '../social-committee'

const normalizeName = (name: string) =>
  name
    .toLowerCase()
    .replace(/\b(dr|mr|mrs|madam)\b\.?/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .sort()
    .join(' ')

const unique = (values: string[]) => new Set(values).size

describe('staff data', () => {
  it('lists each person once', () => {
    expect(unique(staff.map((member) => member.id))).toBe(staff.length)
    expect(unique(staff.map((member) => normalizeName(member.name)))).toBe(staff.length)
    expect(unique(staff.map((member) => member.image))).toBe(staff.length)
  })

  it('lists Dr. Richard Mbarika Fondoh once', () => {
    expect(staff.filter((member) => /fondoh/i.test(member.name))).toHaveLength(1)
  })

  it('places every member in a displayed group', () => {
    const groups = staffGroups.map((group) => group.id)
    staff.forEach((member) => expect(groups).toContain(member.group))
  })

  it('points to photos that exist', () => {
    const missing = staff.filter(
      (member) => !existsSync(join(process.cwd(), 'public', member.image))
    )
    expect(missing).toEqual([])
  })

  // next/image returns 400 for these files when the name contains a comma
  it('has no commas in photo file names', () => {
    expect(staff.filter((member) => member.image.includes(','))).toEqual([])
  })

  it('takes committee names and photos from the staff list', () => {
    ;[committeeHead, ...committeeMembers].forEach(({ id, name, image }) =>
      expect(staff).toContainEqual(expect.objectContaining({ id, name, image }))
    )
  })
})
