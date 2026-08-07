import MainLayout from "../components/layout/MainLayout";

function Products() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Products
          </h1>

          <p className="mt-2 text-slate-500">
            Add and manage your product information.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Add Product
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter your raw product information to begin generating
            commerce-ready intelligence.
          </p>

          <button
            type="button"
            className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Add Product
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

export default Products;