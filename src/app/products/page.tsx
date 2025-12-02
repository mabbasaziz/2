import Sidebar from "@/components/Sidebar";

const ProductsPage = () => {
  return (
    <div className="flex h-screen w-full">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl p-6 lg:p-8">
          {/* PageHeading */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-gray-900 dark:text-white text-3xl font-bold leading-tight tracking-tight">
                إدارة المنتجات والأسعار
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">
                إضافة وتعديل وحذف المنتجات في المقصف.
              </p>
            </div>
            <button className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-wide transition-colors hover:bg-primary/90">
              <span className="material-symbols-outlined">add</span>
              <span className="truncate">إضافة منتج جديد</span>
            </button>
          </div>
          {/* SearchBar */}
          {/* Table Container */}
          {/* Pagination */}
        </div>
      </main>
    </div>
  );
};

export default ProductsPage;
