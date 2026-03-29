import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnnouncementsBanner from '@/components/AnnouncementsBanner';

export const metadata: Metadata = {
  title: {
    default: "Fulfilling Word Int'l Church — God watches over His word (Jer 1:12, Eze 12:28)",
    template: "%s | Fulfilling Word Int'l Church",
  },
  description:
    "Welcome to Fulfilling Word Int'l Church. Join us for worship, community, and spiritual growth. Watch sermons online, give online, and connect with our family.",
  keywords: ['church', 'worship', 'sermons', 'community', 'faith', 'giving', 'ministries'],
  openGraph: {
    siteName: "Fulfilling Word Int'l Church",
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <AnnouncementsBanner />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
