import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import InputField, { InputFieldProps } from './InputField'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  argTypes: {
    variant: { control: { type: 'select', options: ['filled', 'outlined', 'ghost'] } },
    size: { control: { type: 'select', options: ['sm', 'md', 'lg'] } },
  },
}

export default meta

type Story = StoryObj<typeof InputField>

export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
    helperText: 'This is a helper text',
    variant: 'outlined',
    size: 'md',
  } as Partial<InputFieldProps>,
}

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'name@example.com',
    errorMessage: 'Invalid email',
    invalid: true,
    variant: 'filled',
  } as Partial<InputFieldProps>,
}

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
    showPasswordToggle: true,
    clearable: true,
  } as Partial<InputFieldProps>,
}


export const WithLoading: Story = {
  args: {
    label: 'Search',
    placeholder: 'Searching...',
    loading: true,
    helperText: 'Fetching results...',
  } as Partial<InputFieldProps>,
}

export const WithCounter: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Tell us about yourself',
    maxLength: 100,
    value: 'Short text',
    helperText: 'Max 100 characters',
  } as Partial<InputFieldProps>,
}
