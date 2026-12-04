import { describe, it, expect } from 'vitest'
import { filterMenuByCategory } from '../features.js'

const sampleMenu = [
  { id: '1', name: 'Nasi Lemak', category: 'Mains' },
  { id: '2', name: 'Teh Tarik', category: 'Drinks' },
  { id: '3', name: 'Mee Goreng', category: 'Mains' },
]

describe('filterMenuByCategory (Digit 1)', () => {
  it('returns only items matching the selected category', () => {
    const result = filterMenuByCategory(sampleMenu, 'Mains')
    expect(result).toHaveLength(2)
    expect(result.map((i) => i.name)).toEqual(['Nasi Lemak', 'Mee Goreng'])
  })

  it('returns all items when category is All or empty', () => {
    expect(filterMenuByCategory(sampleMenu, 'All')).toHaveLength(3)
    expect(filterMenuByCategory(sampleMenu, '')).toHaveLength(3)
  })

  it('returns an empty array for an unknown category', () => {
    expect(filterMenuByCategory(sampleMenu, 'Desserts')).toEqual([])
  })
})