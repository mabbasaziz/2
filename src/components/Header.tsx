"use client";

const Header = () => (
  <header className="flex justify-between items-center mb-8">
    <div>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
        لوحة التحكم الرئيسية
      </h2>
    </div>
    <div className="flex items-center gap-6">
      <div className="relative w-64">
        <input
          type="text"
          placeholder="البحث..."
          className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          search
        </span>
      </div>
      <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary">
        <span className="material-symbols-outlined">notifications</span>
        <span className="absolute top-1 right-1 block w-2 h-2 bg-red-500 rounded-full"></span>
      </button>
      <div className="flex items-center gap-3">
        <span className="p-2 rounded-full bg-gray-200 dark:bg-gray-700">
          <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">
            person
          </span>
        </span>
        <div>
          <p className="font-semibold text-gray-800 dark:text-gray-100">
            مرحباً، مدير النظام
          </p>
        </div>
        <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">
          expand_more
        </span>
      </div>
    </div>
  </header>
);

export default Header;
