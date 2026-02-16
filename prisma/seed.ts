import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Hash the admin password
  const hashedPassword = await bcrypt.hash('@Abc123456', 12);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@stockdaq.com' },
    update: {},
    create: {
      email: 'admin@stockdaq.com',
      name: 'StockDAQ Admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // Create sample watchlist items for demo
  const sampleWatchlist = [
    { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', price: 182.45, change: 2.15, changePercent: 1.19 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', exchange: 'NASDAQ', price: 378.85, change: -1.25, changePercent: -0.33 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', exchange: 'NASDAQ', price: 142.56, change: 3.42, changePercent: 2.46 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', exchange: 'NASDAQ', price: 151.94, change: -0.85, changePercent: -0.56 },
    { symbol: 'TSLA', name: 'Tesla Inc.', exchange: 'NASDAQ', price: 248.42, change: 12.67, changePercent: 5.37 },
  ];

  for (const stock of sampleWatchlist) {
    await prisma.watchlist.upsert({
      where: { 
        userId_symbol: {
          userId: admin.id,
          symbol: stock.symbol
        }
      },
      update: {},
      create: {
        userId: admin.id,
        symbol: stock.symbol,
        name: stock.name,
        exchange: stock.exchange,
        price: stock.price,
        change: stock.change,
        changePercent: stock.changePercent,
      },
    });
  }

  console.log('✅ Sample watchlist created');
  console.log('🎉 Database seed completed!');
  console.log('\n📋 Admin Credentials:');
  console.log('Email: admin@stockdaq.com');
  console.log('Password: @Abc123456');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });