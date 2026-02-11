'use client'

import { ShoppingCart, UserPlus, DollarSign, TrendingUp } from 'lucide-react'

interface Activity {
  id: number
  type: 'sale' | 'user' | 'revenue' | 'trend'
  title: string
  description: string
  time: string
}

const activities: Activity[] = [
  {
    id: 1,
    type: 'sale',
    title: 'New order received',
    description: 'Order #1234 from John Doe',
    time: '5 minutes ago',
  },
  {
    id: 2,
    type: 'user',
    title: 'New user registered',
    description: 'Sarah Johnson joined the platform',
    time: '15 minutes ago',
  },
  {
    id: 3,
    type: 'revenue',
    title: 'Payment received',
    description: '$450.00 from Premium subscription',
    time: '1 hour ago',
  },
  {
    id: 4,
    type: 'trend',
    title: 'Sales milestone reached',
    description: '1000 products sold this month',
    time: '2 hours ago',
  },
  {
    id: 5,
    type: 'sale',
    title: 'Order completed',
    description: 'Order #1233 delivered successfully',
    time: '3 hours ago',
  },
]

const iconMap = {
  sale: ShoppingCart,
  user: UserPlus,
  revenue: DollarSign,
  trend: TrendingUp,
}

const colorMap = {
  sale: 'bg-blue-500',
  user: 'bg-green-500',
  revenue: 'bg-purple-500',
  trend: 'bg-orange-500',
}

export default function RecentActivity() {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold mb-6">Recent Activity</h3>
      
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = iconMap[activity.type]
          const bgColor = colorMap[activity.type]
          
          return (
            <div key={activity.id} className="flex gap-4">
              <div className={`${bgColor} p-2 rounded-lg h-fit`}>
                <Icon size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity.time}
                </p>
              </div>
            </div>
          )
        })}
      </div>
      
      <button className="w-full mt-6 py-2 text-sm text-primary hover:bg-secondary rounded-lg transition-colors">
        View all activity
      </button>
    </div>
  )
}
