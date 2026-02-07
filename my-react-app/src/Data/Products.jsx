const productImages = import.meta.glob("../assets/productimg/*.webp", { eager: true });
const toolsImages = import.meta.glob("../assets/toolsimg/*.webp", { eager: true });

// productimg থেকে প্রোডাক্ট তৈরি
const productItems = Object.keys(productImages).map((key, index) => ({
  id: index + 1,
  title: `Product Item ${index + 1}`,
  price: 999 + index * 100,  // numeric price
  priceRange: `${999 + index * 100} - ${1099 + index * 100}`, // optional দেখানোর জন্য
  image: productImages[key].default,
  category: "productimg",
}));

// toolsimg থেকে প্রোডাক্ট তৈরি
const toolsItems = Object.keys(toolsImages).map((key, index) => ({
  id: productItems.length + index + 1,
  title: `Tool Item ${index + 1}`,
  price: 799 + index * 50, // numeric price
  priceRange: `${799 + index * 50} - ${899 + index * 50}`,
  image: toolsImages[key].default,
  category: "toolsimg",
}));

// দুইটা একসাথে মিশিয়ে দিলাম
const products = [...productItems, ...toolsItems];

export default products;

