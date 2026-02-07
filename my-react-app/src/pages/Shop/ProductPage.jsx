
import products from '../../Data/Products';
import ProductCard from '../../components/ProductCard';
import SectionHeader from '../../components/SectionHeader';

const ProductPage = () => {
  return (
    <section className="bg-white py-10 px-4 md:px-10 max-w-7xl mx-auto">

      <SectionHeader title="Our All Products Here" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  );
};

export default ProductPage;

