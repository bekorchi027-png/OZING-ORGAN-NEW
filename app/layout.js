
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from '../context/AuthContext';
import Header from '../components/Header';

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "O'zing O'rgan - Tarix va Geografiya",
  description: "Interaktiv testlar orqali bilimingizni sinang va mustahkamlang.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body className={inter.className}>
        <AuthProvider>
          <Header />
          <main className="bg-gray-50">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
