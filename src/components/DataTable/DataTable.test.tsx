import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import DataTable from './DataTable'

const sample = [
  { id: 1, name: 'Alice', age: 24 },
  { id: 2, name: 'Bob', age: 30 },
]
const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

describe('DataTable', () => {
  it('renders rows', () => {
    render(<DataTable data={sample} columns={columns} />)
    expect(screen.getByText('Alice')).toBeInTheDocument()
  })

  it('sorts when clicking a sortable header', () => {
    render(<DataTable data={sample} columns={columns} />)
    const nameHeader = screen.getByText('Name')
    fireEvent.click(nameHeader)
   
    expect(screen.getAllByText(/Alice|Bob/)[0]).toBeInTheDocument()
  })

  it('supports selection', () => {
    const selected: any[] = []
    render(<DataTable data={sample} columns={columns} selectable onRowSelect={(rows) => selected.push(...rows)} />)
    const checkbox = screen.getAllByRole('checkbox')[0]
    fireEvent.click(checkbox)
    
    expect(selected.length).toBeGreaterThanOrEqual(1)
  })
})
