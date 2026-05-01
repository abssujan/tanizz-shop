"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Plus,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Trash2,
  Edit2,
  ArrowUpCircle,
  ArrowDownCircle,
  Search,
} from "lucide-react";

// --- Types ---
interface Transaction {
  id: string;
  date: string;
  productName: string;
  pageName: string;
  amount: number;
}

interface Financial {
  id: string;
  date: string;
  deposit: number;
  expense: number;
  rateBdt: number;
  remark?: string;
}

// Initial Data
const initialTransactions: Transaction[] = [
  {
    id: "1",
    date: "2026-04-15",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 15,
  },
  {
    id: "2",
    date: "2026-04-18",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "3",
    date: "2026-04-18",
    productName: "T-Shirt",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "4",
    date: "2026-04-18",
    productName: "90X Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "5",
    date: "2026-04-19",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "6",
    date: "2026-04-19",
    productName: "T-Shirt",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "7",
    date: "2026-04-19",
    productName: "90X Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "8",
    date: "2026-04-20",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "9",
    date: "2026-04-21",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "10",
    date: "2026-04-22",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "11",
    date: "2026-04-23",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "12",
    date: "2026-04-24",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "13",
    date: "2026-04-25",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "14",
    date: "2026-04-26",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "15",
    date: "2026-04-27",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "16",
    date: "2026-04-28",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "17",
    date: "2026-04-28",
    productName: "Youbuy Whiting Cream new post",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "18",
    date: "2026-04-28",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "19",
    date: "2026-04-29",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "20",
    date: "2026-04-29",
    productName: "Youbuy Whiting Cream new post",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "21",
    date: "2026-04-29",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "22",
    date: "2026-04-30",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "23",
    date: "2026-04-30",
    productName: "Youbuy Whiting Cream new post",
    pageName: "Tanizz Shop",
    amount: 2,
  },
  {
    id: "24",
    date: "2026-04-30",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "25",
    date: "2026-05-01",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "26",
    date: "2026-05-01",
    productName: "Youbuy Whiting Cream new post",
    pageName: "Tanizz Shop",
    amount: 2,
  },
  {
    id: "27",
    date: "2026-05-01",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
];

const initialFinancials: Financial[] = [
  {
    id: "1",
    date: "2026-04-14",
    deposit: 13000,
    expense: 3268,
    rateBdt: 130,
    remark: "Buying $25",
  },
  {
    id: "2",
    date: "2026-04-15",
    deposit: 0,
    expense: 6620,
    rateBdt: 130,
    remark: "Buying $50",
  },
  {
    id: "3",
    date: "2026-04-20",
    deposit: 3800,
    expense: 6600,
    rateBdt: 130,
    remark: "Buying $50",
  },
  {
    id: "4",
    date: "2026-04-26",
    deposit: 18000,
    expense: 13240,
    rateBdt: 130,
    remark: "Buying $100",
  },
  {
    id: "5",
    date: "2026-04-26",
    deposit: 0,
    expense: 5000,
    rateBdt: 130,
    remark: "tonmoy 5000",
  },
];

// --- Form Component ---
function FinancialForm({
  onSubmit,
  initialData,
  onClose,
}: {
  onSubmit: (data: Omit<Financial, "id">) => void;
  initialData?: Financial;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    date: initialData?.date || new Date().toISOString().split("T")[0],
    deposit: initialData?.deposit || "",
    expense: initialData?.expense || "",
    rateBdt: initialData?.rateBdt || 130,
    remark: initialData?.remark || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      date: formData.date,
      deposit: Number(formData.deposit) || 0,
      expense: Number(formData.expense) || 0,
      rateBdt: Number(formData.rateBdt) || 130,
      remark: formData.remark,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 pt-2">
      <div className="space-y-2">
        <Label className="text-slate-600 font-semibold text-xs uppercase tracking-wider">
          তারিখ
        </Label>
        <Input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
          className="rounded-xl border-slate-200"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-emerald-600 font-semibold text-xs uppercase tracking-wider">
            ডিপোজিট (৳)
          </Label>
          <Input
            type="number"
            placeholder="0"
            value={formData.deposit}
            onChange={(e) =>
              setFormData({ ...formData, deposit: e.target.value })
            }
            className="rounded-xl border-emerald-100 focus:border-emerald-500 focus:ring-emerald-500"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-rose-600 font-semibold text-xs uppercase tracking-wider">
            খরচ (৳)
          </Label>
          <Input
            type="number"
            placeholder="0"
            value={formData.expense}
            onChange={(e) =>
              setFormData({ ...formData, expense: e.target.value })
            }
            className="rounded-xl border-rose-100 focus:border-rose-500 focus:ring-rose-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-slate-600 font-semibold text-xs uppercase tracking-wider">
          বিনিময় হার (Exchange Rate)
        </Label>
        <Input
          type="number"
          value={formData.rateBdt}
          onChange={(e) =>
            setFormData({ ...formData, rateBdt: Number(e.target.value) })
          }
          className="rounded-xl border-slate-200"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-slate-600 font-semibold text-xs uppercase tracking-wider">
          মন্তব্য
        </Label>
        <Input
          placeholder="লেনদেনের বিবরণ লিখুন..."
          value={formData.remark}
          onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
          className="rounded-xl border-slate-200"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-12 font-bold transition-all active:scale-[0.98]"
      >
        {initialData ? "তথ্য আপডেট করুন" : "নতুন তথ্য যোগ করুন"}
      </Button>
    </form>
  );
}

// --- Main Page ---
export default function Home() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);
  const [financials, setFinancials] = useState(initialFinancials);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const totalDollar = useMemo(
    () => transactions.reduce((sum, tx) => sum + tx.amount, 0),
    [transactions],
  );
  const totalExpenseBDT = useMemo(
    () => financials.reduce((sum, f) => sum + f.expense, 0),
    [financials],
  );
  const totalDeposits = useMemo(
    () => financials.reduce((sum, f) => sum + f.deposit, 0),
    [financials],
  );
  const currentBalance = totalDeposits - totalExpenseBDT;

  const filteredTransactions = transactions.filter((tx) =>
    tx.productName.toLowerCase().includes(search.toLowerCase()),
  );

  const handleAddFinancial = (data: Omit<Financial, "id">) => {
    if (editingId) {
      setFinancials(
        financials.map((f) => (f.id === editingId ? { ...f, ...data } : f)),
      );
      setEditingId(null);
    } else {
      setFinancials((prev) => [
        { id: Date.now().toString(), ...data },
        ...prev,
      ]);
    }
    setOpenDialog(false);
  };

  const handleDeleteFinancial = (id: string) => {
    setFinancials(financials.filter((f) => f.id !== id));
  };

  return (
    <main className="min-h-screen bg-[#FDFDFD] pb-20">
      <div className="container mx-auto p-4 md:p-8 max-w-6xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
              Finance Dashboard
            </h1>
            <p className="text-slate-500 font-medium mt-1">
              আপনার ডলার একাউন্ট ও লেনদেনের সহজ হিসাব
            </p>
          </div>
          <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-100 rounded-2xl h-14 px-8 font-bold flex gap-2">
                <Plus className="h-5 w-5" /> রেকর্ড যোগ করুন
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-[30px] border-none shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black text-slate-900">
                  লেনদেনের এন্ট্রি
                </DialogTitle>
              </DialogHeader>
              <FinancialForm
                initialData={
                  editingId
                    ? financials.find((f) => f.id === editingId)
                    : undefined
                }
                onSubmit={handleAddFinancial}
                onClose={() => {
                  setOpenDialog(false);
                  setEditingId(null);
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <Card className="border-none shadow-sm bg-white rounded-3xl p-2">
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Wallet className="text-blue-600 h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  মোট ব্যালেন্স
                </p>
                <h2
                  className={`text-2xl font-black mt-1 ${currentBalance >= 0 ? "text-slate-900" : "text-rose-600"}`}
                >
                  ৳{currentBalance.toLocaleString()}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white rounded-3xl p-2">
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="bg-emerald-50 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <ArrowUpCircle className="text-emerald-600 h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-500 uppercase tracking-widest">
                  ডিপোজিট
                </p>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  ৳{totalDeposits.toLocaleString()}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white rounded-3xl p-2">
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="bg-rose-50 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <ArrowDownCircle className="text-rose-600 h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-rose-500 uppercase tracking-widest">
                  মোট খরচ
                </p>
                <h2 className="text-2xl font-black text-slate-900 mt-1">
                  ৳{totalExpenseBDT.toLocaleString()}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-slate-900 rounded-3xl p-2">
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="bg-slate-800 w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-blue-400">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  অ্যাড খরচ (USD)
                </p>
                <h2 className="text-2xl font-black text-white mt-1">
                  ${totalDollar.toLocaleString()}
                </h2>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent History Table (লেবেল সহ আপডেট করা হয়েছে) */}
          <Card className="lg:col-span-1 border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
            <CardHeader className="px-6 py-5 border-b border-slate-50">
              <CardTitle className="text-xl font-black text-slate-800 tracking-tight">
                লেনদেনের ইতিহাস
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-50">
                {financials.length > 0 ? (
                  financials.map((fin) => (
                    <div
                      key={fin.id}
                      className="p-5 hover:bg-slate-50/50 transition-all group"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-black text-slate-900">
                            {fin.date}
                          </p>
                          <p className="text-xs text-slate-400 mt-1 font-medium italic">
                            “{fin.remark || "কোন নোট নেই"}”
                          </p>
                        </div>
                        <div className="text-right flex flex-col gap-2">
                          {fin.deposit > 0 && (
                            <div className="flex flex-col items-end">
                              <span className="text-[9px] uppercase font-bold text-emerald-500 leading-none mb-1">
                                Deposit
                              </span>
                              <span className="text-emerald-600 font-black text-sm bg-emerald-50 px-2 py-0.5 rounded-md">
                                + ৳{fin.deposit.toLocaleString()}
                              </span>
                            </div>
                          )}
                          {fin.expense > 0 && (
                            <div className="flex flex-col items-end">
                              <span className="text-[9px] uppercase font-bold text-rose-500 leading-none mb-1">
                                Expense
                              </span>
                              <span className="text-rose-600 font-black text-sm bg-rose-50 px-2 py-0.5 rounded-md">
                                - ৳{fin.expense.toLocaleString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex justify-end mt-4 opacity-0 group-hover:opacity-100 gap-3 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                        <button
                          onClick={() => {
                            setEditingId(fin.id);
                            setOpenDialog(true);
                          }}
                          className="flex items-center gap-1 text-[11px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full hover:bg-blue-100"
                        >
                          <Edit2 className="h-3 w-3" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteFinancial(fin.id)}
                          className="flex items-center gap-1 text-[11px] font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full hover:bg-rose-100"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-10 text-center text-slate-400 text-sm italic">
                    কোন তথ্য পাওয়া যায়নি
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Ad Expense Details */}
          <Card className="lg:col-span-2 border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
            <CardHeader className="px-6 py-5 border-b border-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="text-xl font-black text-slate-800 tracking-tight">
                অ্যাড ট্রানজেকশন বিস্তারিত
              </CardTitle>
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="পণ্য বা পেজ দিয়ে খুঁজুন..."
                  className="pl-10 h-10 text-xs bg-slate-50 border-none rounded-xl focus-visible:ring-blue-500 w-full"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-slate-50">
                    <TableHead className="font-bold text-slate-700 py-4 pl-6 text-[11px] uppercase tracking-widest">
                      তারিখ
                    </TableHead>
                    <TableHead className="font-bold text-slate-700 text-[11px] uppercase tracking-widest">
                      পণ্যের বিবরণ
                    </TableHead>
                    <TableHead className="text-right font-bold text-slate-700 pr-8 text-[11px] uppercase tracking-widest">
                      পরিমাণ
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((tx) => (
                    <TableRow
                      key={tx.id}
                      className="hover:bg-slate-50/30 border-slate-50 transition-colors"
                    >
                      <TableCell className="text-slate-500 text-xs font-semibold pl-6">
                        {tx.date}
                      </TableCell>
                      <TableCell>
                        <div className="font-black text-slate-900 text-sm">
                          {tx.productName}
                        </div>
                        <div className="text-[10px] uppercase text-blue-600 font-black tracking-tighter mt-0.5">
                          {tx.pageName}
                        </div>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <span className="inline-flex items-center justify-center bg-slate-900 text-white px-3 py-1.5 rounded-xl font-black text-xs min-w-[60px]">
                          ${tx.amount.toFixed(2)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredTransactions.length === 0 && (
                <div className="p-10 text-center text-slate-400 text-sm">
                  কোন অ্যাড রেকর্ড খুঁজে পাওয়া যায়নি
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
