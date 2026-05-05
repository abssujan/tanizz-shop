'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Edit2, Check, X } from 'lucide-react';

interface Transaction {
  id: string;
  date: string;
  productName: string;
  pageName: string;
  amount: number;
}

interface EditableTransactionsTableProps {
  transactions: Transaction[];
  onUpdate?: (updatedTransactions: Transaction[]) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export function EditableTransactionsTable({
  transactions,
  onUpdate,
  search,
  onSearchChange,
}: EditableTransactionsTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Transaction>>({});
  const [localTransactions, setLocalTransactions] = useState(transactions);

  useEffect(() => {
    setLocalTransactions(transactions);
  }, [transactions]);

  const filteredTransactions = localTransactions.filter((tx) =>
    tx.productName.toLowerCase().includes(search.toLowerCase()),
  );

  const handleEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setEditValues({ ...transaction });
  };

  const handleSave = (id: string) => {
    const updated = localTransactions.map((tx) =>
      tx.id === id ? { ...tx, ...editValues } : tx,
    );
    setLocalTransactions(updated);
    setEditingId(null);
    setEditValues({});
    onUpdate?.(updated);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditValues({});
  };

  const handleCellChange = (field: keyof Transaction, value: any) => {
    setEditValues((prev) => ({
      ...prev,
      [field]: field === 'amount' ? Number(value) : value,
    }));
  };

  return (
    <Card className="lg:col-span-2 border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
      <CardHeader className="px-6 py-5 border-b border-slate-50 flex justify-between items-center">
        <CardTitle className="text-xl font-black text-slate-800">
          অ্যাড ট্রানজেকশন
        </CardTitle>
        <div className="relative w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search..."
            className="pl-9 h-9 text-xs bg-slate-50 border-none rounded-xl"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </CardHeader>

      <CardContent className="p-0 overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Header Row - Spreadsheet Style */}
          <div className="flex bg-slate-50/80 border-b border-slate-200 sticky top-0">
            <div className="w-12 flex items-center justify-center border-r border-slate-200 bg-slate-100 text-xs font-bold text-slate-500">
              #
            </div>
            <div className="flex-1 min-w-[120px] px-4 py-4 border-r border-slate-200 font-bold text-sm text-slate-700 bg-slate-50">
              তারিখ
            </div>
            <div className="flex-1 min-w-[200px] px-4 py-4 border-r border-slate-200 font-bold text-sm text-slate-700 bg-slate-50">
              পণ্যের বিবরণ
            </div>
            <div className="flex-1 min-w-[150px] px-4 py-4 border-r border-slate-200 font-bold text-sm text-slate-700 bg-slate-50">
              পেজ নাম
            </div>
            <div className="w-28 px-4 py-4 border-r border-slate-200 font-bold text-sm text-slate-700 bg-slate-50 text-right">
              পরিমাণ ($)
            </div>
            <div className="w-20 px-4 py-4 font-bold text-sm text-slate-700 bg-slate-50 flex items-center justify-center">
              কাজ
            </div>
          </div>

          {/* Data Rows - Spreadsheet Style */}
          {filteredTransactions.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-slate-400">
              <p className="text-sm">কোনো লেনদেন পাওয়া যায়নি</p>
            </div>
          ) : (
            filteredTransactions.map((tx, index) => (
              <div
                key={tx.id}
                className="flex border-b border-slate-100 hover:bg-blue-50/50 transition-colors group"
              >
                {/* Row Number */}
                <div className="w-12 flex items-center justify-center border-r border-slate-100 bg-slate-50/30 text-xs text-slate-400 font-semibold">
                  {index + 1}
                </div>

                {/* Date Cell */}
                <div className="flex-1 min-w-[120px] px-4 py-4 border-r border-slate-100 flex items-center">
                  {editingId === tx.id ? (
                    <Input
                      type="date"
                      value={editValues.date || ''}
                      onChange={(e) => handleCellChange('date', e.target.value)}
                      className="h-8 text-xs border-blue-300 focus:ring-blue-400"
                    />
                  ) : (
                    <span className="text-sm text-slate-700 font-medium">{tx.date}</span>
                  )}
                </div>

                {/* Product Name Cell */}
                <div className="flex-1 min-w-[200px] px-4 py-4 border-r border-slate-100 flex items-center">
                  {editingId === tx.id ? (
                    <Input
                      value={editValues.productName || ''}
                      onChange={(e) => handleCellChange('productName', e.target.value)}
                      className="h-8 text-xs border-blue-300 focus:ring-blue-400"
                      placeholder="পণ্যের নাম"
                    />
                  ) : (
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{tx.productName}</div>
                    </div>
                  )}
                </div>

                {/* Page Name Cell */}
                <div className="flex-1 min-w-[150px] px-4 py-4 border-r border-slate-100 flex items-center">
                  {editingId === tx.id ? (
                    <Input
                      value={editValues.pageName || ''}
                      onChange={(e) => handleCellChange('pageName', e.target.value)}
                      className="h-8 text-xs border-blue-300 focus:ring-blue-400"
                      placeholder="পেজ নাম"
                    />
                  ) : (
                    <span className="text-[10px] text-blue-600 font-bold uppercase">
                      {tx.pageName}
                    </span>
                  )}
                </div>

                {/* Amount Cell */}
                <div className="w-28 px-4 py-4 border-r border-slate-100 flex items-center justify-end">
                  {editingId === tx.id ? (
                    <Input
                      type="number"
                      value={editValues.amount || ''}
                      onChange={(e) => handleCellChange('amount', e.target.value)}
                      className="h-8 text-xs border-blue-300 focus:ring-blue-400 text-right"
                      placeholder="0"
                    />
                  ) : (
                    <span className="bg-slate-900 text-white px-3 py-1 rounded-lg font-black text-xs">
                      ${tx.amount}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="w-20 px-4 py-4 flex items-center justify-center gap-2">
                  {editingId === tx.id ? (
                    <>
                      <button
                        onClick={() => handleSave(tx.id)}
                        className="p-2 rounded-lg bg-emerald-100 text-emerald-600 hover:bg-emerald-200 transition-colors"
                        title="সংরক্ষণ করুন"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={handleCancel}
                        className="p-2 rounded-lg bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors"
                        title="বাতিল করুন"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleEdit(tx)}
                      className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 opacity-0 group-hover:opacity-100 transition-all"
                      title="সম্পাদনা করুন"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
