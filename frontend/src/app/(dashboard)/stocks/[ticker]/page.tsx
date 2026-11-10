import { StockDetail } from '@/components/stock-detail/StockDetail'

export const dynamic = 'force-dynamic'

export default function StockPage({ params }: { params: { ticker: string } }) {
  return <StockDetail symbol={params.ticker.toUpperCase()} />
}
