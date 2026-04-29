export interface Transaction {
  id: string
  date: string
  productName: string
  pageName: string
  amount: number
  total: number
  type: 'purchase' | 'refund' | 'other' | 'Boosting Facebook Ads'
}

export interface Financial {
  id: string
  date: string
  deposit: number
  expense: number
  rateBdt: number
  totalDollar: number
  currentBalance: number
  remark: string
}
