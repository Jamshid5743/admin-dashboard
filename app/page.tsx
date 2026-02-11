import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import StatsCard from '@/components/StatsCard'
import { RevenueChart, SalesChart, CategoryChart } from '@/components/Charts'
import UserTable from '@/components/UserTable'
import RecentActivity from '@/components/RecentActivity'
import { 
  Users, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp 
} from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <Header />
        
        <main className="p-6 space-y-6">
          {/* Welcome */}
          <div className="animate-fadeIn">
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slideIn">
            <StatsCard
              title="Total Users"
              value="2,543"
              change="+12.5% from last month"
              changeType="positive"
              icon={Users}
              iconColor="bg-blue-500"
            />
            <StatsCard
              title="Total Orders"
              value="1,234"
              change="+8.2% from last month"
              changeType="positive"
              icon={ShoppingCart}
              iconColor="bg-purple-500"
            />
            <StatsCard
              title="Revenue"
              value="$45,678"
              change="+23.1% from last month"
              changeType="positive"
              icon={DollarSign}
              iconColor="bg-green-500"
            />
            <StatsCard
              title="Growth"
              value="18.2%"
              change="-2.4% from last month"
              changeType="negative"
              icon={TrendingUp}
              iconColor="bg-orange-500"
            />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueChart />
            <SalesChart />
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <UserTable />
            </div>
            <div className="lg:col-span-1">
              <RecentActivity />
            </div>
          </div>

          {/* Additional Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Top Products</h3>
                  <select className="px-3 py-1 bg-secondary border border-border rounded-lg text-sm">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 90 days</option>
                  </select>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Wireless Headphones', sales: 234, revenue: '$11,700', trend: '+15%' },
                    { name: 'Smart Watch', sales: 189, revenue: '$9,450', trend: '+8%' },
                    { name: 'Laptop Stand', sales: 156, revenue: '$4,680', trend: '+12%' },
                    { name: 'USB-C Cable', sales: 143, revenue: '$1,430', trend: '+5%' },
                    { name: 'Desk Mat', sales: 98, revenue: '$2,940', trend: '-3%' },
                  ].map((product, index) => (
                    <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-muted-foreground">{product.sales} sales</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{product.revenue}</div>
                        <div className={`text-sm ${product.trend.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {product.trend}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <CategoryChart />
          </div>
        </main>
      </div>
    </div>
  )
}
