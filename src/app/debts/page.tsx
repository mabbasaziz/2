import Sidebar from "@/components/Sidebar";

const DebtsPage = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">
          إدارة ديون الطلاب
        </h2>
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
          {/* Search, Filter, and Add Button */}
          {/* Debts Table */}
          {/* Pagination */}
        </div>
      </main>
    </div>
  );
};

export default DebtsPage;
