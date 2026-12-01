import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { usePage, Link, router } from '@inertiajs/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LayoutDashboard, UserRound, LogOut } from 'lucide-react';

// بياخد اول حرف من اول كلمتين في الاسم (زي ما فلامنت بتعمل)
function getInitials(name = '') {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase(); 
}

// ... جوه الكومبوننت بتاعك
const { auth } = usePage().props;
const user = auth?.user;

const handleLogout = (e) => {
  e.preventDefault();
  router.post('/logout');
};



const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "الرئيسية", href: "/" },
    { name: "المميزات", href: "/#features" },
    { name: "الإحصائيات", href: "/#stats" },
    { name: "الشهادات", href: "/#testimonials" },
    { name: "الأسئلة", href: "/#faq" },
    { name: "خارطة الطريق", href: "/timeline" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center">
              <span className="text-2xl font-bold text-white">م</span>
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:block">
              نظام رفيق للإدارة والمحاسبة
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons + Theme Toggle */}
<div className="hidden md:flex items-center gap-3">
  <ThemeToggle />

  {user ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted transition-colors">
          <span className="text-sm font-medium">{user.name}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-hero text-white text-xs font-bold">
            {getInitials(user.name)}
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/admin" className="flex items-center gap-2 cursor-pointer">
            <LayoutDashboard className="h-4 w-4" />
            لوحة التحكم
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/profile" className="flex items-center gap-2 cursor-pointer">
            <UserRound className="h-4 w-4" />
            الملف الشخصي
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleLogout}
          className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          تسجيل الخروج
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <>
      <Button variant="ghost" size="sm" asChild>
        <Link href="/admin/login">تسجيل الدخول</Link>
      </Button>
      <Button size="sm" className="bg-gradient-hero hover:opacity-90" asChild>
        <Link href="/admin/register?type=merchant">جرب مجاناً</Link>
      </Button>
    </>
  )}
</div>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-scale-in">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (  
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <ThemeToggle />
                <Button variant="outline" size="sm" asChild>
                  <a href="/admin/login">تسجيل الدخول</a>
                </Button>
                <Button size="sm" className="bg-gradient-hero hover:opacity-90" asChild>
                  <a href="/admin/register?type=merchant">جرب مجاناً</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
