import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, X, Moon, Sun, User, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useAppDispatch } from '@/store/hooks';
import { logoutUser } from '@/store/slices/authSlice';
import { ROUTES } from '@/utils/constants';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleLogout = async () => {
    await dispatch(logoutUser());
    router.push(ROUTES.LOGIN);
  };

  return (
    <nav className="navbar">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={ROUTES.HOME} className="text-2xl font-bold text-primary-600">
            🐾 PetAdopt
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href={ROUTES.HOME} className="nav-link">
              Home
            </Link>
            <Link href={ROUTES.PETS} className="nav-link">
              Pets
            </Link>
            {isAuthenticated && (
              <Link href={ROUTES.APPLICATIONS} className="nav-link">
                My Applications
              </Link>
            )}
            {isAdmin && (
              <Link href={ROUTES.ADMIN_DASHBOARD} className="nav-link">
                Admin
              </Link>
            )}
          </div>

          {/* Right side actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Auth buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm">
                  {user?.name}
                  {isAdmin && (
                    <span className="ml-2 px-2 py-1 text-xs bg-primary-100 text-primary-800 rounded">
                      Admin
                    </span>
                  )}
                </span>
                <button onClick={handleLogout} className="btn-secondary">
                  <LogOut size={16} className="mr-2" />
                  Logout
                </button>
              </div>
            ) : (
              <Link href={ROUTES.LOGIN} className="btn-primary">
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href={ROUTES.HOME} className="mobile-nav-link">
              Home
            </Link>
            <Link href={ROUTES.PETS} className="mobile-nav-link">
              Pets
            </Link>
            {isAuthenticated && (
              <>
                <Link href={ROUTES.APPLICATIONS} className="mobile-nav-link">
                  My Applications
                </Link>
                {isAdmin && (
                  <Link href={ROUTES.ADMIN_DASHBOARD} className="mobile-nav-link">
                    Admin
                  </Link>
                )}
                <button onClick={handleLogout} className="mobile-nav-link text-left w-full">
                  Logout
                </button>
              </>
            )}
            {!isAuthenticated && (
              <Link href={ROUTES.LOGIN} className="mobile-nav-link">
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;