# StockDAQ.org - Financial Market Analytics Platform

A production-ready financial market analytics platform built with Next.js 14, TypeScript, and modern web technologies.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Database**
   ```bash
   npm run db:push
   npm run db:seed
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Prisma Studio: `npm run db:studio`

### Default Admin Account

- Email: admin@stockdaq.com
- Password: @Abc123456

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Charts**: Recharts
- **Internationalization**: next-intl (20 languages)

## 📁 Project Structure

```
stockdaq/
├── app/                    # Next.js App Router
├── components/             # Reusable UI components
├── lib/                    # Utility functions
├── prisma/                 # Database schema & seed
├── messages/               # Internationalization
├── public/                 # Static assets
└── middleware.ts           # Route protection
```

## 🔐 Authentication & Authorization

- **Role-based access control** (USER | ADMIN)
- **Protected routes** with middleware
- **Secure password hashing** with bcrypt

## 💳 Subscription Plans

1. **Basic Investor** - $29/month
2. **Pro Analyst** - $99/month  
3. **Institutional** - $299/month

## 🌍 Multi-Language Support

Available in 20 languages including:
English, Spanish, French, German, Portuguese, Italian, Dutch, Arabic, Chinese, Japanese, Korean, Hindi, Turkish, Russian, Swedish, Polish, Indonesian, Thai, Vietnamese, Urdu

## 📱 Pages & Features

### Public Pages
- **Home**: Market overview, indices, news
- **Markets**: Stocks, ETFs, Bonds, Crypto
- **Indices**: Major market indices
- **News**: Financial market news
- **Pricing**: Subscription plans with Stripe
- **Login/Signup**: User authentication

### Protected Pages
- **Dashboard**: User profile, watchlist, subscription
- **Admin** (Admin only): User management, revenue overview

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push database schema
- `npm run db:seed` - Seed database with admin user
- `npm run db:studio` - Open Prisma Studio

## 🚀 Deployment

### Vercel (Recommended)

1. Connect repository to Vercel
2. Set environment variables
3. Deploy automatically

### Manual Deployment

```bash
npm run build
npm run start
```

## 🔧 Environment Variables

Required environment variables (set in `.env.local`):

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="your-domain.com"
NEXTAUTH_SECRET="your-secret-key"
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
```

## 🎨 Design System

- **Primary Color**: Deep Blue (#0033A0)
- **Secondary Color**: Midnight Navy (#0A0F2C)  
- **Accent Color**: Bright Cyan (#00BFFF)
- **Typography**: Inter font family
- **Layout**: Grid-based institutional design

## 📊 Database Schema

- **Users**: Authentication & profile management
- **Subscriptions**: Stripe payment tracking
- **Watchlists**: User saved stocks

## 🔒 Security Features

- Password hashing with bcrypt
- Protected API routes
- Role-based middleware
- Stripe webhook validation
- SQL injection prevention

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

**StockDAQ.org** - Professional Financial Market Analytics Platform