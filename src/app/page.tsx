import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Image from "next/image";

const StatsCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    <div className="bg-red-500 text-white p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">إجمالي الديون المستحقة</h3>
        <span className="bg-white/20 p-2 rounded-lg">
          <span className="material-symbols-outlined text-red-200">
            account_balance_wallet
          </span>
        </span>
      </div>
      <div>
        <p className="text-3xl font-bold">15,450 ر.س</p>
        <p className="text-sm opacity-80">+2.5% عن الشهر الماضي</p>
      </div>
    </div>
    <div className="bg-orange-500 text-white p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">المدفوعات المتأخرة</h3>
        <span className="bg-white/20 p-2 rounded-lg">
          <span className="material-symbols-outlined text-orange-200">
            hourglass_top
          </span>
        </span>
      </div>
      <div>
        <p className="text-3xl font-bold">45 طالب</p>
        <p className="text-sm opacity-80">بحاجة لمتابعة عاجلة</p>
      </div>
    </div>
    <div className="bg-green-500 text-white p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">إيرادات اليوم</h3>
        <span className="bg-white/20 p-2 rounded-lg">
          <span className="material-symbols-outlined text-green-200">
            paid
          </span>
        </span>
      </div>
      <div>
        <p className="text-3xl font-bold">2,300 ر.س</p>
        <p className="text-sm opacity-80">مبيعات المقصف اليومية</p>
      </div>
    </div>
    <div className="bg-primary text-white p-6 rounded-lg shadow-md flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">مصروفات الأسبوع</h3>
        <span className="bg-white/20 p-2 rounded-lg">
          <span className="material-symbols-outlined text-blue-200">
            shopping_cart
          </span>
        </span>
      </div>
      <div>
        <p className="text-3xl font-bold">4,120 ر.س</p>
        <p className="text-sm opacity-80">شراء مواد غذائية</p>
      </div>
    </div>
  </div>
);

const DebtNotices = () => (
  <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md mb-8">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
        إشعارات الديون المستحقة
      </h3>
      <div className="flex items-center gap-2 text-sm">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <span>
          <strong className="text-red-500">8</strong> ديون تستحق خلال 3 أيام
        </span>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-gray-800 dark:text-gray-100">
              عبدالله الفهيد
            </p>
            <p className="text-sm text-red-600 dark:text-red-400 font-semibold">
              متأخر يومين
            </p>
          </div>
          <p className="text-lg font-bold text-red-500">75 ر.س</p>
        </div>
        <a href="#" className="mt-3 inline-block text-sm text-primary hover:underline">
          عرض التفاصيل
        </a>
      </div>
      <div className="border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-gray-800 dark:text-gray-100">
              سارة إبراهيم
            </p>
            <p className="text-sm text-orange-600 dark:text-orange-400 font-semibold">
              يستحق غداً
            </p>
          </div>
          <p className="text-lg font-bold text-orange-500">110 ر.س</p>
        </div>
        <a href="#" className="mt-3 inline-block text-sm text-primary hover:underline">
          عرض التفاصيل
        </a>
      </div>
      <div className="border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-gray-800 dark:text-gray-100">
              فهد العتيبي
            </p>
            <p className="text-sm text-orange-600 dark:text-orange-400 font-semibold">
              يستحق بعد يومين
            </p>
          </div>
          <p className="text-lg font-bold text-orange-500">45 ر.س</p>
        </div>
        <a href="#" className="mt-3 inline-block text-sm text-primary hover:underline">
          عرض التفاصيل
        </a>
      </div>
      <a
        href="#"
        className="flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800/50 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
      >
        <span className="material-symbols-outlined text-3xl">arrow_forward</span>
        <span className="mt-1 font-semibold">إدارة كل الديون</span>
      </a>
    </div>
  </div>
);

const Charts = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
    <div className="lg:col-span-1 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        حالة تحصيل الديون
      </h3>
      <div className="flex items-center justify-center gap-8">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#dc2626"
              strokeDasharray="10, 90"
              strokeWidth="3.5"
            ></path>
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#f59e0b"
              strokeDasharray="25, 75"
              strokeDashoffset="-10"
              strokeWidth="3.5"
            ></path>
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#16a34a"
              strokeDasharray="65, 35"
              strokeDashoffset="-35"
              strokeWidth="3.5"
            ></path>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800 dark:text-white">
              65%
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              محصلة
            </span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="text-sm">محصلة</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="text-sm">مستحقة</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-600"></span>
            <span className="text-sm">متأخرة جداً</span>
          </div>
        </div>
      </div>
    </div>
    <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        ملخص الإيرادات والمصروفات (أسبوعي)
      </h3>
      <Image
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjNZSgpPVLbexjHGlj9oPOgUNzjG-rEeSMAYv2CSvphZeVViiRPg05H9-gUNYaxPCpvvcw-Gcdacl5Mk1yVUIPa6e76LDcpBwKppOxe_w5yNv0WtXNphCjrIakcuqdmSow9hxX7C-v_glM8mcTDK5RE_OE-mUCn1VuMvaPLMrXvlaJg6dQrMc_eHpTU1kueaUd7KFeykHswdPymKHymgYIA4dSZzJ1UwvSff1bbA-TwbuKYaqM5e46SsNGyE2k3nFmjONS8ZPQ31fL"
        alt="Bar chart showing weekly income and expenses"
        width={800}
        height={400}
        className="w-full h-auto"
      />
    </div>
  </div>
);

const RecentPayments = () => (
  <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
    <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
      أحدث المدفوعات المسجلة
    </h3>
    <div className="overflow-x-auto">
      <table className="w-full text-right">
        <thead className="border-b-2 border-gray-200 dark:border-gray-700">
          <tr>
            <th className="p-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
              اسم الطالب
            </th>
            <th className="p-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
              المبلغ
            </th>
            <th className="p-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
              التاريخ
            </th>
            <th className="p-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
              طريقة الدفع
            </th>
            <th className="p-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
              الحالة
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-gray-100 dark:border-gray-800">
            <td className="p-3 font-medium text-gray-800 dark:text-gray-200">
              أحمد علي
            </td>
            <td className="p-3 text-gray-600 dark:text-gray-300">50 ر.س</td>
            <td className="p-3 text-gray-600 dark:text-gray-300">
              24/05/2024
            </td>
            <td className="p-3 text-gray-600 dark:text-gray-300">نقدي</td>
            <td className="p-3">
              <span className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-xs font-bold px-3 py-1 rounded-full">
                مكتمل
              </span>
            </td>
          </tr>
          <tr className="border-b border-gray-100 dark:border-gray-800">
            <td className="p-3 font-medium text-gray-800 dark:text-gray-200">
              فاطمة حسن
            </td>
            <td className="p-3 text-gray-600 dark:text-gray-300">120 ر.س</td>
            <td className="p-3 text-gray-600 dark:text-gray-300">
              24/05/2024
            </td>
            <td className="p-3 text-gray-600 dark:text-gray-300">
              تحويل بنكي
            </td>
            <td className="p-3">
              <span className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-xs font-bold px-3 py-1 rounded-full">
                مكتمل
              </span>
            </td>
          </tr>
          <tr>
            <td className="p-3 font-medium text-gray-800 dark:text-gray-200">
              يوسف محمد
            </td>
            <td className="p-3 text-gray-600 dark:text-gray-300">30 ر.س</td>
            <td className="p-3 text-gray-600 dark:text-gray-300">
              23/05/2024
            </td>
            <td className="p-3 text-gray-600 dark:text-gray-300">نقدي</td>
            <td className="p-3">
              <span className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 text-xs font-bold px-3 py-1 rounded-full">
                معلق
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default function HomePage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 w-main">
        <main className="p-8 overflow-y-auto">
          <Header />
          <StatsCards />
          <DebtNotices />
          <Charts />
          <RecentPayments />
        </main>
      </div>
    </div>
  );
}
