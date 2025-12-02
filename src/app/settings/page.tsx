import Sidebar from "@/components/Sidebar";

const SettingsPage = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="layout-content-container flex flex-col w-full">
          <div className="flex flex-wrap justify-between gap-3 pb-4">
            <p className="text-[#0d1b12] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
              إعدادات النظام
            </p>
          </div>
          <div className="pb-3 border-b border-[#cfe7d7] dark:border-gray-700">
            <div className="flex gap-8">
              {/* Tabs */}
            </div>
          </div>
          <div className="mt-6 space-y-10">
            {/* General Information Section */}
            {/* Notification Settings Section */}
          </div>
          <div className="mt-10 pt-6 border-t border-[#cfe7d7] dark:border-gray-700 flex justify-end gap-4">
            <button className="flex items-center justify-center gap-2 h-12 px-6 font-semibold rounded-lg text-[#0d1b12] dark:text-gray-200 bg-transparent hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              إلغاء
            </button>
            <button className="flex items-center justify-center gap-2 h-12 px-6 font-semibold rounded-lg text-[#0d1b12] bg-primary hover:bg-primary/90 transition-colors">
              حفظ التغييرات
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
