# Admin Dashboard

A modern, fully-featured admin dashboard built with Next.js 14, TypeScript, and Tailwind CSS. Features analytics, data visualization, user management, and dark mode support.

## Features

- 📊 **Rich Analytics** - Multiple chart types with Recharts
- 📱 **Fully Responsive** - Works on all devices
- 🌙 **Dark/Light Mode** - Toggle between themes
- 📈 **Data Visualization** - Area, Bar, Line, and Pie charts
- 👥 **User Management** - User table with actions
- 🎨 **Modern UI** - Clean, professional design
- ⚡ **Fast Performance** - Optimized with Next.js 14
- 🔍 **Search Functionality** - Quick search bar
- 🔔 **Notifications** - Activity tracking
- 📊 **Real-time Stats** - Key metrics display

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Fonts:** Inter, Fira Code

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone or extract the project
```bash
cd admin-dashboard
```

2. Install dependencies
```bash
npm install
```

3. Run development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
admin-dashboard/
├── app/
│   ├── globals.css          # Global styles + theme
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Dashboard page
├── components/
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── Header.tsx           # Top header with search
│   ├── StatsCard.tsx        # Statistics cards
│   ├── Charts.tsx           # Chart components
│   ├── UserTable.tsx        # Users table
│   └── RecentActivity.tsx   # Activity feed
├── tailwind.config.js       # Tailwind + theme config
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
```

## Features Overview

### 1. Dashboard Analytics
- Revenue overview chart
- Weekly sales bar chart
- Category distribution pie chart
- Key performance indicators

### 2. User Management
- User list table
- Status indicators
- Role badges
- Quick actions

### 3. Recent Activity
- Real-time activity feed
- Categorized events
- Time stamps
- Activity icons

### 4. Top Products
- Product rankings
- Sales data
- Revenue tracking
- Trend indicators

### 5. Theme System
- Light/Dark mode toggle
- System preference detection
- Persistent theme choice
- Smooth transitions

## Customization

### Change Color Scheme

Edit `tailwind.config.js` and `app/globals.css`:

```css
/* Light mode */
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... other colors */
}

/* Dark mode */
.dark {
  --primary: 217.2 91.2% 59.8%;
  --secondary: 217.2 32.6% 17.5%;
  /* ... other colors */
}
```

### Add New Chart Types

In `components/Charts.tsx`:

```tsx
import { LineChart, Line } from 'recharts'

export function CustomChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={yourData}>
        {/* Configure chart */}
      </LineChart>
    </ResponsiveContainer>
  )
}
```

### Modify Stats Cards

In `app/page.tsx`:

```tsx
<StatsCard
  title="Your Metric"
  value="1,234"
  change="+10%"
  changeType="positive"
  icon={YourIcon}
  iconColor="bg-blue-500"
/>
```

### Connect to Real API

Replace mock data with API calls:

```tsx
'use client'

import { useEffect, useState } from 'react'

export default function Dashboard() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(setData)
  }, [])
  
  // Use real data in components
}
```

## Adding Authentication

1. Install NextAuth.js:
```bash
npm install next-auth
```

2. Create `app/api/auth/[...nextauth]/route.ts`
3. Protect routes with middleware
4. Add login/logout functionality

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import on [Vercel](https://vercel.com)
3. Deploy!

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## Performance Optimization

- Use Next.js Image component for images
- Implement lazy loading for charts
- Enable static generation where possible
- Optimize bundle size
- Use React Server Components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Free to use for personal and commercial projects

## Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
