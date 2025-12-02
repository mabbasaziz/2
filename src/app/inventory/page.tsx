import Sidebar from "@/components/Sidebar";

const InventoryPage = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="mx-auto max-w-7xl">
          {/* PageHeading */}
          <div className="flex flex-wrap justify-between gap-3 mb-6">
            <div className="flex min-w-72 flex-col gap-2">
              <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-text-light-primary dark:text-text-dark-primary">
                إدارة المخزون
              </p>
              <p className="text-base font-normal leading-normal text-text-light-secondary dark:text-text-dark-secondary">
                إدارة مخزون المنتجات في المقصف المدرسي.
              </p>
            </div>
          </div>
          {/* ActionPanel */}
          {/* Toolbar and Search */}
          {/* Products Table */}
        </div>
      </main>
    </div>
  );
};

export default InventoryPage;
