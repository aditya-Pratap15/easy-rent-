import { useState, useEffect } from "react";
import { Menu, X, LogOut, Wrench } from "lucide-react";
import { getCurrentUser, logoutUser } from "../app/utils/localData";

export default function Header() {
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
    const handleStorage = () => setUser(getCurrentUser());
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    window.location.href = '/';
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#F0EDE8] shadow-sm font-inter">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#EA580C] flex items-center justify-center shadow-sm">
              <Wrench size={18} color="white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-tight text-[#1C1917]">
                EasyRent
              </span>
              <span className="text-[9px] font-semibold text-[#A8A29E] uppercase tracking-widest">
                Equipment Marketplace
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <a
              href="/"
              className="px-4 py-2 rounded-lg text-sm font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#FEF9F4] transition-all"
            >
              Browse
            </a>
            <a
              href="/dashboard"
              className="px-4 py-2 rounded-lg text-sm font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#FEF9F4] transition-all"
            >
              Dashboard
            </a>
          </div>

          {/* User Actions */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FEF9F4] border border-[#F0EDE8]">
                  <div className="w-6 h-6 rounded-full bg-[#EA580C] flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#1C1917]">
                    {user.name}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-[#A8A29E] hover:text-red-500 hover:bg-red-50 transition-all"
                  title="Sign Out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <>
                <a
                  href="/account/signin"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[#57534E] hover:text-[#1C1917] hover:bg-[#FEF9F4] transition-all"
                >
                  Sign In
                </a>
                <a
                  href="/account/signup"
                  className="px-4 py-2 rounded-lg bg-[#EA580C] text-sm font-semibold text-white hover:bg-[#C2410C] transition-all shadow-sm"
                >
                  Join Now
                </a>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-[#57534E] hover:bg-[#FEF9F4]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-1 border-t border-[#F0EDE8]">
            <a
              href="/"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#57534E] hover:bg-[#FEF9F4]"
            >
              Browse
            </a>
            <a
              href="/dashboard"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#57534E] hover:bg-[#FEF9F4]"
            >
              Dashboard
            </a>
            {user && (
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50"
              >
                Sign Out
              </button>
            )}
            {!user && (
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href="/account/signin"
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[#57534E] text-center border border-[#F0EDE8] hover:bg-[#FEF9F4]"
                >
                  Sign In
                </a>
                <a
                  href="/account/signup"
                  className="block px-3 py-2 rounded-lg text-sm font-semibold text-white bg-[#EA580C] text-center hover:bg-[#C2410C]"
                >
                  Join Now
                </a>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
