# EcoTrack Logistics - Sustainable Delivery Tracking Platform

A functional web application prototype for tracking eco-friendly deliveries with GPS simulation, route optimization, and role-based dashboards.

## 🚀 Quick Start

### Running Locally

1. **Open in Browser**
   - Simply open `index.html` in any modern web browser
   - Or use the built-in development server:

```bash
npm install
npm run dev
```

2. **Access the Application**
   - Local server: `http://localhost:5173`
   - The app will automatically open in your default browser

## 📋 Features

### 1. GPS Tracking Simulation
- Real-time GPS coordinate updates (auto-refresh every 30 seconds)
- Track packages by ID (ECO123, ECO456, ECO789, etc.)
- Visual status progression: Picked Up → In Transit → Out for Delivery → Delivered
- Delay alerts for packages running >30 minutes behind schedule
- Manual location update button (simulates 5-minute GPS update)

### 2. Route Optimization
- Calculate two route options:
  - **Shortest Distance**: Fastest route
  - **Lowest Emissions**: Eco-friendly alternative
- Compare distance, time, CO₂ emissions, and fuel cost
- 20% chance of API failure simulation (uses cached data)
- Visual route representation with SVG

### 3. Ticket Management
- Submit support tickets with priority levels
- Categories: Tracking Issue, Delivery Problem, Billing, Other
- Auto-generated ticket IDs (TKT1001, TKT1002, etc.)
- View recent tickets with status tracking
- Stored in browser localStorage

### 4. Role-Based Authentication (Simulated)

**Customer Dashboard** (`customer@ecotrack.com` / `demo123`)
- Track all packages
- View delivery history
- Create support tickets
- See CO₂ savings

**Driver Dashboard** (`driver01` / `demo123`)
- View today's deliveries
- Update package locations
- Route navigation
- Delivery schedule

**Supervisor Dashboard** (`supervisor` / `demo123`)
- Monitor all drivers
- View delivery metrics
- Track CO₂ savings across fleet
- System-wide analytics

## 🎯 Demo Credentials

All passwords work with `demo123` for prototype purposes:

- **Customer**: `customer@ecotrack.com` / `demo123`
- **Driver**: `driver01` / `demo123`
- **Supervisor**: `supervisor` / `demo123`

## 🧪 Testing Instructions

### Track a Package
1. Navigate to "Track" page
2. Enter tracking ID: `ECO123`, `ECO456`, `ECO789`, `ECO234`, or `ECO567`
3. Watch auto-refresh update location every 30 seconds
4. Click "Update Location Now" to simulate GPS update

### Calculate Route
1. Go to "Route" page
2. Enter pickup location (e.g., "London, UK")
3. Enter delivery location (e.g., "Manchester, UK")
4. Select vehicle type
5. Compare shortest vs. eco-friendly routes

### Submit Support Ticket
1. Visit "Support" page
2. Select priority and category
3. Enter description
4. Submit and view in recent tickets list

### Try Role-Based Dashboards
1. Go to "Login" page
2. Use quick login buttons or enter credentials
3. Explore different dashboard views

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── layout/          # Header, Footer
│   └── features/        # Dashboard components
├── pages/               # Route pages
├── lib/
│   ├── data.ts         # Mock data and storage
│   ├── tracking.ts     # GPS simulation logic
│   ├── routing.ts      # Route calculation
│   └── auth.ts         # Authentication logic
└── App.tsx             # Main app component
```

## 🛠 Technology Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **React Router** for navigation
- **localStorage** for data persistence (no backend needed)

## ⚠️ Important Notes

### This is a PROTOTYPE
- **NO real databases** - uses localStorage and in-memory arrays
- **NO real GPS APIs** - simulated with Math.random()
- **NO real authentication** - hardcoded credentials
- **NO payment processing**
- **NOT production-ready** - for demonstration purposes only

### Known Limitations
- Data resets on browser cache clear
- GPS coordinates are simulated
- Route calculations are mock data
- All passwords are the same (`demo123`)
- No server-side validation

## 🌐 Deployment

### Deploy to Netlify/Vercel
1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting platform

### Environment
- No environment variables required
- No API keys needed
- Fully client-side application

## 📱 Responsive Design

- Mobile-first approach
- Works on phones, tablets, and desktops
- Touch-friendly UI elements
- Auto-adjusting layouts

## 🎨 Design Features

- Clean logistics theme with emerald green and slate blue
- Color-coded status indicators
- Auto-refreshing data displays
- Loading states and toast notifications
- Accessible form controls

## 📊 Mock Data

The app includes pre-populated data:
- 5 sample parcels with different statuses
- 3 active drivers
- 3 vehicle types with emission factors
- 2 sample support tickets

## 🔧 Customization

To modify mock data, edit `src/lib/data.ts`:
- Add more parcels
- Change driver names
- Adjust vehicle emission factors
- Customize user credentials

## 📄 License

This is a student project prototype. Not licensed for commercial use.

## 🤝 Support

For issues or questions about this prototype:
- Check the code comments
- Review the mock data structure
- Test with provided demo credentials

---

**Built with ❤️ for sustainable logistics education**
