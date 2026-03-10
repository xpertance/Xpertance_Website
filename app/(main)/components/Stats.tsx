export default function Stats() {
  const stats = [
    {
      value: '25,356',
      label: 'Happy Customers',
      sublabel: 'Across all industries'
    },
    {
      value: '1M+',
      label: 'Transactions Processed',
      sublabel: 'Every month'
    },
    {
      value: '95%',
      label: 'Customer Satisfaction',
      sublabel: 'Based on reviews'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-white mb-3">
                  {stat.value}
                </div>
                <div className="text-xl font-semibold text-indigo-100 mb-2">
                  {stat.label}
                </div>
                <div className="text-indigo-200">
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <h3 className="text-3xl font-bold text-white mb-4">
              Let&apos;s get started today
            </h3>
            <p className="text-indigo-100 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses that trust our platform to manage their operations efficiently
            </p>
            <button className="px-8 py-4 bg-white text-indigo-600 rounded-lg hover:bg-gray-50 transition-colors font-semibold shadow-xl">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}