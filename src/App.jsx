import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import Footer from "./components/Footer";
import Support from "./pages/Support";
import FAQ from "./pages/FAQ";
import ReturnPolicy from "./pages/ReturnPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import { Toaster } from "react-hot-toast";

import AdminCreateProduct from "./pages/AdminCreateProduct";

// Inside your Routes:
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Toaster position="top-center" />

      <Routes>
        <Route path="/admin/create-product" element={<AdminCreateProduct />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/support" element={<Support />} />
        {/* Filters */}
        {/* <Route path="/category/:categoryName" element={<CategoryPage />} /> */}

        {/* Search */}
        {/* <Route path="/search" element={<SearchResults />} />

        <Route path="/account" element={<Account />} /> */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/product/:productId" element={<ProductDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
