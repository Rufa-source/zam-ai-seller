export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">
            ZAM AI Seller
          </h1>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-8">
          Dashboard
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold text-lg">
              Amazon Listings
            </h3>

            <p className="text-4xl mt-4 font-bold text-blue-600">
              0
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold text-lg">
              Flipkart Products
            </h3>

            <p className="text-4xl mt-4 font-bold text-green-600">
              0
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold text-lg">
              Meesho Products
            </h3>

            <p className="text-4xl mt-4 font-bold text-purple-600">
              0
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold text-lg">
              AI Listings Generated
            </h3>

            <p className="text-4xl mt-4 font-bold text-red-600">
              0
            </p>
          </div>

        </div>

        <div className="mt-10 bg-white rounded-xl shadow p-8">
          <h3 className="text-2xl font-bold mb-4">
            Welcome
          </h3>

          <p className="text-gray-600">
            This dashboard will help you manage Amazon, Flipkart, and Meesho listings,
            generate AI-powered product content, and track your business in one place.
          </p>
        </div>
      </section>
    </main>
  );
}