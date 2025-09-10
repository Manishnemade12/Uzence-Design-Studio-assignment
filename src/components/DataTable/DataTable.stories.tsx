// DataTable.stories.tsx
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import DataTable, { Column } from './DataTable'

type Row = { id: number; name: string; age: number }

const columns: Column<Row>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

const sample: Row[] = [
  { id: 1, name: 'Alice', age: 24 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Charlie', age: 21 },
]

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
}

export default meta

type Story = StoryObj<typeof DataTable>

// Default table: multiple row selection + sorting
export const Default: Story = {
  args: {
    data: sample,
    columns,
    selectable: true,
    selectableMode: 'multiple',
  },
}

// Single row selection mode
export const SingleSelection: Story = {
  args: {
    data: sample,
    columns,
    selectable: true,
    selectableMode: 'single',
  },
}

// Table with no selection, just sorting
export const NoSelection: Story = {
  args: {
    data: sample,
    columns,
    selectable: false,
  },
}

// Loading state
export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
    selectable: false,
  },
}

// Empty state
export const Empty: Story = {
  args: {
    data: [],
    columns,
    selectable: true,
  },
}

// Large dataset example
export const LargeDataset: Story = {
  args: {
    data: Array.from({ length: 20 }, (_, i) => ({ id: i + 1, name: `User ${i + 1}`, age: 20 + i })),
    columns,
    selectable: true,
    selectableMode: 'multiple',
  },
}
