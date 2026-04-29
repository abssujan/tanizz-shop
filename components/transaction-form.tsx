'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface TransactionFormProps {
  onSubmit: (data: any) => void
}

export function TransactionForm({ onSubmit }: TransactionFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    productName: '',
    pageName: '',
    amount: '',
    total: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.productName || !formData.pageName || !formData.amount) {
      alert('Please fill in all required fields')
      return
    }
    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
      total: parseFloat(formData.total || formData.amount),
    })
    setFormData({
      date: new Date().toISOString().split('T')[0],
      productName: '',
      pageName: '',
      amount: '',
      total: '',
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="date">Date</Label>
        <Input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="productName">Product Name *</Label>
        <Input
          id="productName"
          name="productName"
          placeholder="e.g., Whitening Cream"
          value={formData.productName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pageName">Page Name *</Label>
        <Input
          id="pageName"
          name="pageName"
          placeholder="e.g., Tanizz Shop"
          value={formData.pageName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Amount ($) *</Label>
        <Input
          id="amount"
          name="amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={formData.amount}
          onChange={handleChange}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="total">Total ($)</Label>
        <Input
          id="total"
          name="total"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={formData.total}
          onChange={handleChange}
        />
      </div>

      <Button type="submit" className="w-full">
        Add Transaction
      </Button>
    </form>
  )
}
