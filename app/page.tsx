import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="container-max flex items-center justify-between h-16">
          <div className="text-2xl font-bold text-primary-600">Zantara</div>
          <div className="flex gap-4">
            <Link href="/pricing" className="text-gray-600 hover:text-primary-600">
              Pricing
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-primary-600">
              Login
            </Link>
            <Link href="/register" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container-max py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">
            Launch Your E-Commerce Store in Minutes
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Zantara empowers sellers with a secure, scalable multi-tenant platform. 
            Get your own store with subdomain, manage products, process payments, and grow your business.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register" className="btn-primary text-lg">
              Start Free
            </Link>
            <Link href="/pricing" className="btn-secondary text-lg">
              View Plans
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 mt-12">
        <div className="container-max">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Zantara?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="text-3xl mb-4">🏪</div>
              <h3 className="text-xl font-semibold mb-2">Your Own Store</h3>
              <p className="text-gray-600">
                Get a unique subdomain (storename.zantara.store) or connect your custom domain
              </p>
            </div>
            <div className="card">
              <div className="text-3xl mb-4">💳</div>
              <h3 className="text-xl font-semibold mb-2">Flexible Payments</h3>
              <p className="text-gray-600">
                Connect Paystack, Flutterwave, or Kora. We never hold your funds.
              </p>
            </div>
            <div className="card">
              <div className="text-3xl mb-4">📦</div>
              <h3 className="text-xl font-semibold mb-2">Digital & Physical</h3>
              <p className="text-gray-600">
                Sell digital products with instant delivery or manage physical inventory
              </p>
            </div>
            <div className="card">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Enterprise Security</h3>
              <p className="text-gray-600">
                Bank-level encryption, PCI compliance, and strict tenant isolation
              </p>
            </div>
            <div className="card">
              <div className="text-3xl mb-4">📊</div>
              <h3 className="text-xl font-semibold mb-2">Analytics & Insights</h3>
              <p className="text-gray-600">
                Track orders, revenue, and performance in real-time dashboard
              </p>
            </div>
            <div className="card">
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-2">Scale Instantly</h3>
              <p className="text-gray-600">
                Upgrade plans anytime with more products, orders, and features
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16 mt-12">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Selling?</h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of sellers growing their business on Zantara
          </p>
          <Link href="/register" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 inline-block">
            Create Your Store Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Zantara</h3>
              <p className="text-sm">
                Empowering sellers with secure, scalable e-commerce solutions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="text-sm space-y-2">
                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="#features" className="hover:text-white">Features</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 Zantara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}