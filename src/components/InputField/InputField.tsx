import React, { useId, useState } from 'react'
import { cx } from '../../utils/cx'

export interface InputFieldProps {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: 'filled' | 'outlined' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  type?: string
  clearable?: boolean
  showPasswordToggle?: boolean
  loading?: boolean
  maxLength?: number
}

export default function InputField({
  value = '',
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  clearable = false,
  showPasswordToggle = false,
  loading = false,
  maxLength,
}: InputFieldProps) {
  const id = useId()
  const helperId = `${id}-helper`
  const errorId = `${id}-error`

  const [showPassword, setShowPassword] = useState(false)
  const inputType =
    type === 'password' && showPasswordToggle
      ? showPassword
        ? 'text'
        : 'password'
      : type

  const sizes: Record<string, string> = {
    sm: 'py-2 px-2 text-sm rounded-md',
    md: 'py-3 px-3 text-base rounded-lg',
    lg: 'py-4 px-4 text-lg rounded-xl',
  }

  const variantStyles: Record<string, string> = {
    filled:
      'bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200',
    outlined:
      'bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200',
    ghost:
      'bg-transparent border border-transparent focus:border-gray-300 dark:focus:border-gray-600 focus:ring-0',
  }

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : helperId}
          maxLength={maxLength}
          type={inputType}
          className={cx(
            'w-full outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed',
            sizes[size],
            variantStyles[variant],
            invalid ? 'ring-2 ring-red-300 border-red-500' : ''
          )}
        />

        {/* clear button */}
        {clearable && !disabled && value && (
          <button
            type="button"
            aria-label="Clear input"
            onClick={() =>
              onChange?.({
                target: { value: '' },
              } as unknown as React.ChangeEvent<HTMLInputElement>)
            }
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}

        {/* password toggle */}
        {showPasswordToggle && type === 'password' && (
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}

        {/* loading spinner */}
        {loading && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-indigo-500" />
          </div>
        )}
      </div>

      {/* helper/error/counter */}
      <div className="mt-1 flex justify-between items-center">
        {invalid && errorMessage ? (
          <p id={errorId} className="text-sm text-red-600">
            {errorMessage}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-sm text-gray-500">
            {helperText}
          </p>
        ) : (
          <span />
        )}

        {maxLength && (
          <span className="text-xs text-gray-400">
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </div>
  )
}
