export default function SolutionSection() {
  const solutions = [
    {
      title: "Structured Financial Recording",
      description:
        "Every sale, purchase, payment, and expense flows through a disciplined accounting system that keeps your financial records accurate.",
      icon: "📊",
    },
    {
      title: "Automated Reconciliation",
      description:
        "Bank statements and GST data are automatically matched with your transactions to identify mismatches and ensure compliance.",
      icon: "🔄",
    },
    {
      title: "Real-Time Financial Visibility",
      description:
        "Dashboards and reports give you instant insight into revenue, receivables, payables, inventory, and cash flow.",
      icon: "📈",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold text-gray-900">
            How TaxInvoice Solves the Problem
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Built to bring structure, clarity, and financial discipline to growing businesses.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((item, index) => (
            <div
              key={index}
              className="p-8 border border-gray-200 rounded-2xl hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}