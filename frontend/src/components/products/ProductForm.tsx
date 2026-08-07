import { useState } from "react";

type ProductResult = {
  message: string;
  product: {
    name: string;
    brand: string;
    category: string;
  };
  intelligence: {
    generated_description: string;
    key_specifications: string;
    missing_information: string[];
    data_quality: number;
    confidence: number;
  };
};

function ProductForm() {
  const [productName, setProductName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [specifications, setSpecifications] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ProductResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/products/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_name: productName,
            brand,
            category,
            description,
            specifications,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to analyze product.");
      }

      const data: ProductResult = await response.json();

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while analyzing the product."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Product Name */}
      <div>
        <label
          htmlFor="productName"
          className="block text-sm font-medium text-slate-700"
        >
          Product Name
        </label>

        <input
          id="productName"
          type="text"
          value={productName}
          onChange={(event) => setProductName(event.target.value)}
          placeholder="e.g. Industrial Centrifugal Pump"
          className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Brand */}
      <div>
        <label
          htmlFor="brand"
          className="block text-sm font-medium text-slate-700"
        >
          Brand / Manufacturer
        </label>

        <input
          id="brand"
          type="text"
          value={brand}
          onChange={(event) => setBrand(event.target.value)}
          placeholder="e.g. ABC Industries"
          className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Category */}
      <div>
        <label
          htmlFor="category"
          className="block text-sm font-medium text-slate-700"
        >
          Product Category
        </label>

        <input
          id="category"
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="e.g. Pumps & Fluid Handling"
          className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-700"
        >
          Product Description
        </label>

        <textarea
          id="description"
          rows={5}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Enter any existing product description or information..."
          className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Specifications */}
      <div>
        <label
          htmlFor="specifications"
          className="block text-sm font-medium text-slate-700"
        >
          Technical Specifications
        </label>

        <textarea
          id="specifications"
          rows={6}
          value={specifications}
          onChange={(event) => setSpecifications(event.target.value)}
          placeholder={`e.g.
Power: 5 HP
Flow Rate: 500 L/min
Material: Stainless Steel
Voltage: 230V`}
          className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Submit */}
      <div className="border-t border-slate-200 pt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Analyzing..." : "Analyze Product"}
        </button>
      </div>
      
      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* AI Product Intelligence */}
      {result && (
        <div className="mt-6 space-y-5 rounded-xl border border-green-200 bg-green-50 p-6">
          {/* Header */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              AI Product Intelligence
            </h2>

            <p className="mt-1 text-sm text-green-700">
              {result.message}
            </p>
          </div>

          {/* Product Overview */}
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">
              Product Overview
            </h3>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Product
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {result.product.name || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Brand
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {result.product.brand || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Category
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {result.product.category || "Not provided"}
                </p>
              </div>
            </div>
          </div>

          {/* Generated Description */}
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">
              Generated Description
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              {result.intelligence.generated_description}
            </p>
          </div>

          {/* Key Specifications */}
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">
              Key Specifications
            </h3>

            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600">
              {result.intelligence.key_specifications ||
                "No specifications provided."}
            </p>
          </div>

          {/* Quality & Confidence */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">
                Data Quality
              </p>

              <p className="mt-2 text-3xl font-bold text-blue-600">
                {result.intelligence.data_quality}%
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Completeness of available product information
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">
                AI Confidence
              </p>

              <p className="mt-2 text-3xl font-bold text-green-600">
                {result.intelligence.confidence}%
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Confidence in the generated intelligence
              </p>
            </div>
          </div>

          {/* Missing Information */}
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-semibold text-slate-900">
              Missing Information
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Information that could improve product completeness.
            </p>

            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {result.intelligence.missing_information.map(
                (item) => (
                  <li key={item}>{item}</li>
                )
              )}
            </ul>
          </div>
        </div>
      )}
    </form>
  );
}

export default ProductForm;