'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white border-b-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-neon-green border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
              <DollarSign className="h-6 w-6 text-black" />
            </div>
            <span className="text-2xl font-black text-black uppercase tracking-tight">
              FinanceBrut
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link
              href="/"
              className="bg-white border-2 border-black px-4 py-2 font-bold text-black uppercase tracking-wide hover:bg-electric-blue hover:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Dashboard
            </Link>
            <Link
              href="/transactions"
              className="bg-white border-2 border-black px-4 py-2 font-bold text-black uppercase tracking-wide hover:bg-hot-pink hover:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Transactions
            </Link>
            <Link
              href="/budgets"
              className="bg-white border-2 border-black px-4 py-2 font-bold text-black uppercase tracking-wide hover:bg-neon-green hover:text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Budgets
            </Link>
            <Link
              href="/investments"
              className="bg-white border-2 border-black px-4 py-2 font-bold text-black uppercase tracking-wide hover:bg-electric-blue hover:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Investments
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              onClick={toggleMobileMenu}
              className="bg-white border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-neon-green"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-black" />
              ) : (
                <Menu className="h-6 w-6 text-black" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t-4 border-black bg-white">
            <div className="px-2 pt-2 pb-3 space-y-2">
              <Link
                href="/"
                className="block bg-white border-2 border-black px-4 py-3 font-bold text-black uppercase tracking-wide hover:bg-electric-blue hover:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/transactions"
                className="block bg-white border-2 border-black px-4 py-3 font-bold text-black uppercase tracking-wide hover:bg-hot-pink hover:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Transactions
              </Link>
              <Link
                href="/budgets"
                className="block bg-white border-2 border-black px-4 py-3 font-bold text-black uppercase tracking-wide hover:bg-neon-green hover:text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Budgets
              </Link>
              <Link
                href="/investments"
                className="block bg-white border-2 border-black px-4 py-3 font-bold text-black uppercase tracking-wide hover:bg-electric-blue hover:text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Investments
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}