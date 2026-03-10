export default function Brands() {
  const brands = [
    { name: 'Oracle', logo: 'ORACLE' },
    { name: 'Morpheus', logo: 'MORPHEUS' },
    { name: 'Samsung', logo: 'SAMSUNG' },
    { name: 'Monday', logo: 'MONDAY' },
    { name: 'Segment', logo: 'SEGMENT' },
  ];

  return (
    <section className="py-12 bg-white border-t border-b border-gray-200">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-gray-500 mb-8">
          Trusted by more than 100+ startups and freelance businesses
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="text-gray-400 font-semibold text-lg hover:text-gray-600 transition-colors"
            >
              {brand.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}