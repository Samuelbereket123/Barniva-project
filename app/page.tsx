import Link from 'next/link';
import { FaUtensils, FaMobileAlt, FaChartLine } from 'react-icons/fa';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';
import UserButtonWrapper from '@/components/UserButton';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-green-600">NutriRwanda</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-green-600">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-green-600">How It Works</a>
              <a href="#about" className="text-gray-700 hover:text-green-600">About</a>
              
              <SignedIn>
                <UserButtonWrapper />
              </SignedIn>
              
              <SignedOut>
                <SignInButton mode="modal">
                  <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
                    Sign In
                  </button>
                </SignInButton>
              </SignedOut>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Smart Nutrition for <span className="text-green-600">Healthy Families</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            AI-powered meal planning that fits your budget, preferences, and nutritional needs. 
            Accessible via web and USSD for everyone in Rwanda.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/register" 
              className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-700 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link 
              href="#how-it-works" 
              className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-50 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <section id="features" className="mt-32">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose NutriRwanda?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-green-600 mb-4">
                <FaUtensils size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Meal Planning</h3>
              <p className="text-gray-600">AI-powered meal suggestions based on your family's nutritional needs and local food availability.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-green-600 mb-4">
                <FaMobileAlt size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Access Anywhere</h3>
              <p className="text-gray-600">Use our web platform or simple USSD service - perfect for all devices and internet conditions.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-green-600 mb-4">
                <FaChartLine size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Budget-Friendly</h3>
              <p className="text-gray-600">Get personalized meal plans that respect your budget and local food prices.</p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="mt-32">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="space-y-8 max-w-3xl mx-auto">
            {[
              {
                number: '1',
                title: 'Create Your Profile',
                description: 'Tell us about your family size, dietary preferences, and budget.'
              },
              {
                number: '2',
                title: 'Get Personalized Recommendations',
                description: 'Our AI analyzes your needs and suggests balanced meal plans.'
              },
              {
                number: '3',
                title: 'Shop & Cook with Confidence',
                description: 'Access ingredient lists and simple recipes tailored to your local market.'
              }
            ].map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-32 bg-green-600 text-white rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Family's Nutrition?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Join thousands of families in Rwanda who are eating better for less.</p>
          <Link 
            href="/register" 
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Start Your Free Trial
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">NutriRwanda</h3>
              <p className="text-gray-400">Smart nutrition solutions for Rwandan families.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-400 hover:text-white">Features</a></li>
                <li><a href="#how-it-works" className="text-gray-400 hover:text-white">How It Works</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-white">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect With Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} NutriRwanda. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
