import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import Navbar from '../components/Navbar';
import { ProProvider } from '../context/ProContext';
import ProModal from '../components/ProModal';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'DocLab AI',
  description: 'AI-Powered Interactive PDF Labs',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      appearance={{
        layout: {
          socialButtonsPlacement: 'bottom',
        },
        variables: {
          colorPrimary: '#4f46e5',
          colorBackground: '#ffffff',
          colorText: '#0f172a',
          colorInputBackground: '#f8fafc',
          colorInputText: '#0f172a',
        }
      }}
    >
      <html lang="en">
        <body className={`${inter.className} bg-[#f8fafc] min-h-screen text-slate-900 selection:bg-indigo-500/20 selection:text-indigo-900`}>
          <ProProvider>
            <Navbar />
            <main className="w-full">
              {children}
            </main>
            <ProModal />
            <Toaster 
              position="bottom-center"
              toastOptions={{
                style: {
                  background: '#ffffff',
                  color: '#0f172a',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                },
              }}
            />
          </ProProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
