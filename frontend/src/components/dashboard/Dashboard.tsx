function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Turn raw product data into commerce-ready intelligence.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Products
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            0
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Products analyzed
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            AI Enrichments
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            0
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Intelligence generated
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Validation
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            0%
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Average data quality
          </p>
        </div>
      </div>

      {/* Product Intelligence */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Product Intelligence
        </h2>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl">
            ✦
          </div>

          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            Add your first product
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Upload or enter product information and let NexaIntel AI
            enrich, validate, and transform it into commerce-ready data.
          </p>

          <button
            type="button"
            className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Add Product
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;