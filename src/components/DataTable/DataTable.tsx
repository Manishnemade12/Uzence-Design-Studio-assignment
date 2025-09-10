import React, { useMemo, useState, useEffect } from 'react'
import { cx } from '../../utils/cx'

export interface Column<T> {
  key: string
  title: string
  dataIndex: keyof T
  sortable?: boolean
}

export interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  loading?: boolean
  selectable?: boolean
  selectableMode?: 'single' | 'multiple'
  onRowSelect?: (selectedRows: T[]) => void
}

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  selectableMode = 'multiple',
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [selected, setSelected] = useState<Set<number>>(new Set())

  const rowsWithIndex = useMemo(() => data.map((row, idx) => ({ row, idx })), [data])

  const sorted = useMemo(() => {
    if (!sortKey) return rowsWithIndex
    const sortedRows = [...rowsWithIndex].sort((a, b) => {
      const av = a.row[sortKey]
      const bv = b.row[sortKey]
      if (av == null && bv == null) return 0
      if (av == null) return 1
      if (bv == null) return -1
      if (typeof av === 'number' && typeof bv === 'number') return av - bv
      return String(av).localeCompare(String(bv))
    })
    if (sortDir === 'desc') sortedRows.reverse()
    return sortedRows
  }, [rowsWithIndex, sortKey, sortDir])

  useEffect(() => {
    if (!onRowSelect) return
    const selectedRows = Array.from(selected).map(i => data[i])
    onRowSelect(selectedRows)
  }, [selected, data, onRowSelect])

  function toggleSort(col: Column<T>) {
    if (!col.sortable) return
    const key = col.dataIndex as keyof T
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  function toggleRow(originalIndex: number) {
    setSelected(prev => {
      const next = new Set(prev)
      if (selectableMode === 'single') {
        if (next.has(originalIndex)) next.clear()
        else {
          next.clear()
          next.add(originalIndex)
        }
      } else {
        if (next.has(originalIndex)) next.delete(originalIndex)
        else next.add(originalIndex)
      }
      return next
    })
  }

  function toggleSelectAll() {
    if (selected.size === data.length) {
      setSelected(new Set())
    } else {
      setSelected(new Set(data.map((_, i) => i)))
    }
  }

  return (
    <div className="w-full overflow-x-auto rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700" role="table" aria-label="Data table">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            {selectable && (
              <th className="px-3 py-2 text-left">
                <input
                  aria-label="Select all rows"
                  type="checkbox"
                  checked={selected.size === data.length && data.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 accent-indigo-500"
                />
              </th>
            )}
            {columns.map(col => (
              <th
                key={col.key}
                scope="col"
                className={cx(
                  'px-3 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300',
                  col.sortable ? 'cursor-pointer select-none' : ''
                )}
                onClick={() => toggleSort(col)}
                aria-sort={sortKey === col.dataIndex ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              >
                <div className="flex items-center gap-1">
                  <span>{col.title}</span>
                  {col.sortable && sortKey === col.dataIndex && (
                    <span aria-hidden>{sortDir === 'asc' ? '▲' : '▼'}</span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
          {loading ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-4 text-center text-gray-500 dark:text-gray-400">
                Loading...
              </td>
            </tr>
          ) : sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-4 text-center text-gray-500 dark:text-gray-400">
                No data
              </td>
            </tr>
          ) : (
            sorted.map(({ row, idx }) => (
              <tr
                key={idx}
                className={cx(
                  'transition-colors cursor-pointer',
                  selected.has(idx) ? 'bg-blue-50 dark:bg-blue-900 hover:bg-blue-100 dark:hover:bg-blue-800' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                )}
                onClick={(e) => {
                  if (selectable && (e.target as HTMLElement).tagName !== 'INPUT') {
                    toggleRow(idx)
                  }
                }}
              >
                {selectable && (
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={selected.has(idx)}
                      onChange={() => toggleRow(idx)}
                      aria-label={`Select row ${idx + 1}`}
                      className="w-4 h-4 accent-indigo-500"
                    />
                  </td>
                )}
                {columns.map(col => (
                  <td key={col.key} className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300">
                    {String(row[col.dataIndex] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
