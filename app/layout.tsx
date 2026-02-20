import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'LocalBiz - Find Local Businesses Near You',
    description: 'Discover schools, hospitals, restaurants, and more local businesses in your area. Reviews, ratings, and contact information all in one place.',
    keywords: 'local business, directory, schools, hospitals, restaurants, reviews, ratings',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
