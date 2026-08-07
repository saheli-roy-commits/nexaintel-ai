import { useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import ProductForm from "../components/products/ProductForm";

function Products() {
  const [showForm, setShowForm] = useState(false);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Products
          </h1>

          <p className="mt-2 text-slate-500">
            Add and manage your product information.
          </p>
        </div>

        {!showForm ? (
          /* Add Product Card */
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
              onClick={() => setShowForm(true)}
              className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              + Add Product
            </button>
          </div>
        ) : (
          /* Product Form */
          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Product Information
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the available product data for NexaIntel AI to
                  analyze.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>

            <ProductForm />
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default Products;