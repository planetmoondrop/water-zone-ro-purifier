import { Component, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import LenisProvider from "./components/LenisProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import { LegalPage, NotFoundPage } from "./pages/StaticPages";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false, message: "" };
  }
  static getDerivedStateFromError(error) {
    return { failed: true, message: error?.message || "Unknown error" };
  }
  componentDidCatch(error) {
    console.error("[App ErrorBoundary]", error);
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="grid min-h-screen place-items-center bg-navy px-6 text-center">
          <div>
            <p className="font-display text-2xl font-bold text-white">
              Something went wrong.
            </p>
            <p className="mt-2 text-white/60">
              Please refresh the page — our team is on it.
            </p>
            {import.meta.env.DEV && this.state.message ? (
              <p className="mt-4 max-w-lg text-sm text-red-300">
                {this.state.message}
              </p>
            ) : null}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <LenisProvider />
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-background">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* <Route path="/blog" element={<BlogPage />} /> */}
              {/* <Route path="/blog/:slug" element={<BlogPostPage />} /> */}
              <Route path="/terms" element={<LegalPage kind="terms" />} />
              <Route path="/privacy" element={<LegalPage kind="privacy" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppFloat />
        </div>
        <Toaster position="top-center" richColors />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
