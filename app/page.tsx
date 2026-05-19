"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EditableTransactionsTable } from "@/components/editable-transactions-table";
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
  Wallet,
  Trash2,
  Edit2,
  ArrowUpCircle,
  ArrowDownCircle,
} from "lucide-react";

// Recharts Components
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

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

const getMonthKey = (date: string) => date.slice(0, 7);
const formatMonthLabel = (month: string) =>
  new Date(`${month}-01`).toLocaleString("bn-BD", {
    year: "numeric",
    month: "long",
  });

// --- Initial Data ---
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
  {
    id: "28",
    date: "2026-05-02",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "29",
    date: "2026-05-02",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 2,
  },
  {
    id: "30",
    date: "2026-05-02",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "31",
    date: "2026-05-03",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "32",
    date: "2026-05-03",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "33",
    date: "2026-05-04",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "34",
    date: "2026-05-04",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "35",
    date: "2026-05-05",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "36",
    date: "2026-05-05",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "37",
    date: "2026-05-06",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "38",
    date: "2026-05-06",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "39",
    date: "2026-05-07",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "40",
    date: "2026-05-07",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "41",
    date: "2026-05-08",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "42",
    date: "2026-05-08",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "43",
    date: "2026-05-08",
    productName: "T-Shirt",
    pageName: "Entasi",
    amount: 10,
  },
  {
    id: "44",
    date: "2026-05-09",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 12,
  },
  {
    id: "45",
    date: "2026-05-09",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "46",
    date: "2026-05-09",
    productName: "T-Shirt",
    pageName: "Entasi",
    amount: 10,
  },
  {
    id: "47",
    date: "2026-05-10",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "48",
    date: "2026-05-10",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "49",
    date: "2026-05-10",
    productName: "T-Shirt",
    pageName: "Entasi",
    amount: 10,
  },
  {
    id: "50",
    date: "2026-05-11",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "51",
    date: "2026-05-11",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "52",
    date: "2026-05-11",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "53",
    date: "2026-05-12",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "54",
    date: "2026-05-12",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 10,
  },
  {
    id: "55",
    date: "2026-05-12",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "56",
    date: "2026-05-13",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "57",
    date: "2026-05-13",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "58",
    date: "2026-05-13",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "59",
    date: "2026-05-13",
    productName: "worldcup_jerrsy",
    pageName: "Entasi",
    amount: 2,
  },
  {
    id: "60",
    date: "2026-05-14",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "61",
    date: "2026-05-14",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "62",
    date: "2026-05-14",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "63",
    date: "2026-05-14",
    productName: "worldcup_jerrsy",
    pageName: "Entasi",
    amount: 2,
  },
  {
    id: "64",
    date: "2026-05-15",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "65",
    date: "2026-05-15",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "66",
    date: "2026-05-15",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "67",
    date: "2026-05-15",
    productName: "worldcup_jerrsy",
    pageName: "Entasi",
    amount: 2,
  },
  {
    id: "68",
    date: "2026-05-16",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "69",
    date: "2026-05-16",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "70",
    date: "2026-05-16",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "71",
    date: "2026-05-16",
    productName: "worldcup_jerrsy",
    pageName: "Entasi",
    amount: 2,
  },
  {
    id: "72",
    date: "2026-05-16",
    productName: "Entasi website ad",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "73",
    date: "2026-05-17",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "74",
    date: "2026-05-17",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "75",
    date: "2026-05-17",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "76",
    date: "2026-05-17",
    productName: "worldcup_jerrsy",
    pageName: "Entasi",
    amount: 2,
  },
  {
    id: "77",
    date: "2026-05-17",
    productName: "Entasi website ad",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "78",
    date: "2026-05-17",
    productName: "Flat for sell ad",
    pageName: "Unknown",
    amount: 2,
  },
  {
    id: "79",
    date: "2026-05-18",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "80",
    date: "2026-05-18",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "81",
    date: "2026-05-18",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "82",
    date: "2026-05-18",
    productName: "worldcup_jerrsy",
    pageName: "Entasi",
    amount: 2,
  },
  {
    id: "83",
    date: "2026-05-18",
    productName: "Entasi website ad",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "84",
    date: "2026-05-18",
    productName: "Flat for sell ad",
    pageName: "Unknown",
    amount: 2,
  },
  {
    id: "85",
    date: "2026-05-19",
    productName: "Youbuy Whiting Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "86",
    date: "2026-05-19",
    productName: "Glow Herbal Cream",
    pageName: "Tanizz Shop",
    amount: 5,
  },
  {
    id: "87",
    date: "2026-05-19",
    productName: "T-Shirt solid color",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "88",
    date: "2026-05-19",
    productName: "worldcup_jerrsy",
    pageName: "Entasi",
    amount: 2,
  },
  {
    id: "89",
    date: "2026-05-19",
    productName: "Entasi website ad",
    pageName: "Entasi",
    amount: 5,
  },
  {
    id: "90",
    date: "2026-05-19",
    productName: "Flat for sell ad",
    pageName: "Unknown",
    amount: 2,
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
  {
    id: "6",
    date: "2026-05-01",
    deposit: 13000,
    expense: 13000,
    rateBdt: 130,
    remark: "Buying $100",
  },
  {
    id: "7",
    date: "2026-05-07",
    deposit: 13100,
    expense: 13100,
    rateBdt: 131,
    remark: "Buying $100",
  },
  {
    id: "8",
    date: "2026-05-13",
    deposit: 13100,
    expense: 13100,
    rateBdt: 131,
    remark: "Buying $100",
  },
  {
    id: "9",
    date: "2026-05-18",
    deposit: 13100,
    expense: 13100,
    rateBdt: 131,
    remark: "Buying $100",
  },
];

// --- Financial Form Component ---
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
            className="rounded-xl border-emerald-100"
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
            className="rounded-xl border-rose-100"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label className="text-slate-600 font-semibold text-xs uppercase tracking-wider">
          বিনিময় হার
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
          placeholder="লেনদেনের বিবরণ..."
          value={formData.remark}
          onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
          className="rounded-xl border-slate-200"
        />
      </div>
      <Button
        type="submit"
        className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-12 font-bold"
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
  const [selectedMonth, setSelectedMonth] = useState("all");

  const monthKeys = useMemo(() => {
    const months = new Set<string>();
    financials.forEach((f) => months.add(getMonthKey(f.date)));
    transactions.forEach((tx) => months.add(getMonthKey(tx.date)));
    return ["all", ...Array.from(months).sort((a, b) => b.localeCompare(a))];
  }, [financials, transactions]);

  const filteredFinancials = financials.filter(
    (fin) => selectedMonth === "all" || getMonthKey(fin.date) === selectedMonth,
  );
  const filteredTransactions = transactions.filter(
    (tx) =>
      (selectedMonth === "all" || getMonthKey(tx.date) === selectedMonth) &&
      tx.productName.toLowerCase().includes(search.toLowerCase()),
  );

  // --- Chart Data Processing ---
  const lineChartData = useMemo(() => {
    const dailyData: Record<string, number> = {};
    filteredTransactions.forEach((tx) => {
      dailyData[tx.date] = (dailyData[tx.date] || 0) + tx.amount;
    });
    return Object.entries(dailyData)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredTransactions]);

  const pieChartData = useMemo(() => {
    const pageData: Record<string, number> = {};
    filteredTransactions.forEach((tx) => {
      pageData[tx.pageName] = (pageData[tx.pageName] || 0) + tx.amount;
    });
    return Object.entries(pageData).map(([name, value]) => ({ name, value }));
  }, [filteredTransactions]);

  const PIE_COLORS = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  // --- Calculations ---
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

  const monthlyAdTotals = useMemo(() => {
    const totals: Record<string, number> = {};

    transactions.forEach((tx) => {
      const month = getMonthKey(tx.date);
      totals[month] = (totals[month] || 0) + tx.amount;
    });

    return totals;
  }, [transactions]);

  const selectedMonthDollarTotal =
    selectedMonth === "all"
      ? totalDollar
      : (monthlyAdTotals[selectedMonth] ?? 0);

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

  return (
    <main className="min-h-screen bg-[#FDFDFD] pb-20">
      <div className="container mx-auto p-4 md:p-8 max-w-6xl">
        {/* Header */}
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
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-xl rounded-2xl h-14 px-8 font-bold flex gap-2">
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
          {[
            {
              label: "মোট ব্যালেন্স",
              val: `৳${currentBalance.toLocaleString()}`,
              icon: <Wallet className="text-blue-600" />,
              bg: "bg-blue-50",
            },
            {
              label: "ডিপোজিট",
              val: `৳${totalDeposits.toLocaleString()}`,
              icon: <ArrowUpCircle className="text-emerald-600" />,
              bg: "bg-emerald-50",
            },
            {
              label: "মোট খরচ",
              val: `৳${totalExpenseBDT.toLocaleString()}`,
              icon: <ArrowDownCircle className="text-rose-600" />,
              bg: "bg-rose-50",
            },
            {
              label: "অ্যাড খরচ (USD)",
              val: `$${totalDollar.toLocaleString()}`,
              icon: <DollarSign className="text-blue-400" />,
              bg: "bg-slate-800",
              dark: true,
            },
          ].map((card, i) => (
            <Card
              key={i}
              className={`border-none shadow-sm rounded-3xl p-2 ${card.dark ? "bg-slate-900" : "bg-white"}`}
            >
              <CardContent className="p-5">
                <div
                  className={`${card.bg} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}
                >
                  {card.icon}
                </div>
                <p
                  className={`text-xs font-bold uppercase tracking-widest ${card.dark ? "text-slate-500" : "text-slate-400"}`}
                >
                  {card.label}
                </p>
                <h2
                  className={`text-2xl font-black mt-1 ${card.dark ? "text-white" : "text-slate-900"}`}
                >
                  {card.val}
                </h2>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Month Filter */}
        <div className="mb-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_250px] items-end">
          <div>
            <Label className="text-slate-500 font-semibold text-xs uppercase tracking-wider">
              মাস নির্বাচন
            </Label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="mt-2 w-full md:w-64 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
            >
              {monthKeys.map((month) => (
                <option key={month} value={month}>
                  {month === "all" ? "সব মাস" : formatMonthLabel(month)}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-[28px] bg-slate-900 p-5 text-white shadow-sm">
            <p className="text-xs uppercase tracking-wider text-slate-400">
              নির্বাচিত মাসের মোট অ্যাড ব্যয়
            </p>
            <p className="mt-3 text-3xl font-black">
              ${selectedMonthDollarTotal.toLocaleString()}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {selectedMonth === "all"
                ? "সমস্ত মাসের মোট"
                : formatMonthLabel(selectedMonth)}
            </p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <Card className="border-none shadow-sm rounded-[32px] p-6 bg-white overflow-hidden">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-lg font-black text-slate-800">
                অ্যাড খরচের ট্রেন্ড ($)
              </CardTitle>
            </CardHeader>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineChartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                  />
                  <XAxis
                    dataKey="date"
                    fontSize={10}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(str) => str.split("-")[2]}
                  />
                  <YAxis fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "15px",
                      border: "none",
                      boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#2563eb" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="border-none shadow-sm rounded-[32px] p-6 bg-white overflow-hidden">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-lg font-black text-slate-800">
                পেজ ভিত্তিক খরচ ($)
              </CardTitle>
            </CardHeader>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieChartData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-1 gap-8">
          {/* History List */}
          <Card className="lg:col-span-1 border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
            <CardHeader className="px-6 py-5 border-b border-slate-50">
              <CardTitle className="text-xl font-black text-slate-800">
                লেনদেনের ইতিহাস
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-slate-50">
              {filteredFinancials.map((fin) => (
                <div
                  key={fin.id}
                  className="p-5 hover:bg-slate-50/50 transition-all group"
                >
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm font-black text-slate-900">
                        {fin.date}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 italic">
                        “{fin.remark}”
                      </p>
                    </div>
                    <div className="text-right">
                      {fin.deposit > 0 && (
                        <p className="text-emerald-600 font-black text-sm">
                          + ৳{fin.deposit}
                        </p>
                      )}
                      {fin.expense > 0 && (
                        <p className="text-rose-600 font-black text-sm">
                          - ৳{fin.expense}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Ad Transactions Table */}
          <EditableTransactionsTable
            transactions={filteredTransactions}
            onUpdate={setTransactions}
            search={search}
            onSearchChange={setSearch}
          />
        </div>
      </div>
    </main>
  );
}
