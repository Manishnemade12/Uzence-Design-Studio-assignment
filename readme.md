# My UI Kit

A modern React UI components library built with TypeScript and Tailwind CSS. Includes beautiful, accessible, and responsive components, documented with Storybook.

---

## ✨ Components

### 1. InputField
A flexible input component with validation, variants, sizes, and optional features like clear button and password toggle.

**Features:**
- Label, placeholder, helper text, error message
- States: disabled, invalid, loading
- Variants: filled, outlined, ghost
- Sizes: sm, md, lg
- Optional: clear button, password toggle
- Light & dark theme support

**Props:**
- `value?: string`
- `onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void`
- `label?: string`
- `placeholder?: string`
- `helperText?: string`
- `errorMessage?: string`
- `disabled?: boolean`
- `invalid?: boolean`
- `variant?: 'filled' | 'outlined' | 'ghost'`
- `size?: 'sm' | 'md' | 'lg'`
- `type?: string`
- `clearable?: boolean`
- `showPasswordToggle?: boolean`
- `loading?: boolean`
- `maxLength?: number`

**Example:**
```tsx
<InputField
  label="Name"
  placeholder="Type your name"
  helperText="This is a helper text"
  clearable
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<InputField
  label="Password"
  type="password"
  showPasswordToggle
  clearable
  helperText="You can toggle visibility"
/>
```

---

### 2. DataTable
A responsive data table with sorting, selection, and loading/empty states.

**Features:**
- Display tabular data
- Column sorting (asc/desc)
- Row selection (single/multiple)
- Loading and empty states
- Accessible (ARIA labels)

**Props:**
- `data: T[]`
- `columns: Column<T>[]`
- `loading?: boolean`
- `selectable?: boolean`
- `selectableMode?: 'single' | 'multiple'`
- `onRowSelect?: (selectedRows: T[]) => void`

**Column Props:**
- `key: string`
- `title: string`
- `dataIndex: keyof T`
- `sortable?: boolean`

**Example:**
```tsx
const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

const data = [
  { id: 1, name: 'Alice', age: 24 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Charlie', age: 21 },
];

<DataTable
  data={data}
  columns={columns}
  selectable
  selectableMode="multiple"
  onRowSelect={(rows) => console.log(rows)}
/>
```
