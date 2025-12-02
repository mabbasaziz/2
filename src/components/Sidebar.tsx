"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: "dashboard", label: "لوحة التحكم" },
    { href: "/students", icon: "groups", label: "الطلاب" },
    { href: "/products", icon: "shopping_cart", label: "المنتجات" },
    { href: "/inventory", icon: "inventory_2", label: "إدارة المخزون" },
    { href: "/debts", icon: "receipt_long", label: "الديون" },
    { href: "/suppliers", icon: "local_shipping", label: "الموردين" },
    { href: "/reports", icon: "bar_chart", label: "التقارير" },
    { href: "/settings", icon: "settings", label: "الإعدادات" },
  ];

  return (
    <aside className="w-64 shrink-0 bg-[#f8fcf9] dark:bg-background-dark dark:border-r dark:border-gray-800 p-4 flex flex-col justify-between">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 px-2 py-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAS-7Oxx2468GV2K_Me5e4wFWyQ7YraGsYRumA8bJUkYJm_pZwrl8jJTkUax5GfTsUconZ1l8636LURnpZqiR6vEm1v0_c95PEFBmw-tS8Qr27ZXBxRBhKep2enyiUYIn0ZZt12OTA22yEyJb3YyCV9ZsRN6d2sBMyyIw12MIXGpH9CHQ7NL4HCzywDXHSTa5J9VDY3gy0phQHUa1DsNoW0OGLYbpVKvzhY16IYmFBMyObcpFnhGAugi62QapdB2PnejBclXPFtnZtK")',
            }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-[#0d1b12] dark:text-gray-100 text-base font-medium leading-normal">
              أحمد عبدالله
            </h1>
            <p className="text-[#4c9a66] dark:text-primary/80 text-sm font-normal leading-normal">
              مدير النظام
            </p>
          </div>
        </div>
        <nav className="flex flex-col gap-2 mt-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                pathname === item.href
                  ? "bg-[#e7f3eb] dark:bg-primary/20 text-[#0d1b12] dark:text-white"
                  : "text-[#0d1b12] dark:text-gray-300 hover:bg-[#e7f3eb] dark:hover:bg-primary/10"
              }`}
            >
              <span
                className={`material-symbols-outlined ${
                  pathname === item.href ? "fill" : ""
                }`}
              >
                {item.icon}
              </span>
              <p className="text-sm font-medium leading-normal">
                {item.label}
              </p>
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex flex-col gap-1">
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#0d1b12] dark:text-gray-300 hover:bg-[#e7f3eb] dark:hover:bg-primary/10"
        >
          <span className="material-symbols-outlined">logout</span>
          <p className="text-sm font-medium leading-normal">تسجيل الخروج</p>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
