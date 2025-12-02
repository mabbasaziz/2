import Header from "@/components/Header";

const SuppliersPage = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="px-4 sm:px-6 lg:px-8 xl:px-10 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-full max-w-6xl flex-1 gap-6">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <p className="text-[#0d1b12] dark:text-gray-100 text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">
                إدارة الموردين
              </p>
            </div>
            {/* Search and Add Button */}
            {/* Suppliers Table */}
            {/* Pagination */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default SuppliersPage;
