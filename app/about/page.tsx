import Link from 'next/link';
import { ChevronLeft, Target, Users, Award } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <Link href="/" className="flex items-center text-blue-600 hover:text-blue-700">
                        <ChevronLeft className="w-5 h-5 mr-1" />
                        Back to Home
                    </Link>
                </div>
            </header>

            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-6">About LocalBiz</h1>
                    <p className="text-xl text-gray-600">
                        Your trusted partner in discovering the best local businesses
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 mb-12">
                    <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                        <p>
                            LocalBiz was founded with a simple mission: to connect people with the best local businesses in their area.
                            We understand that finding trustworthy services—whether it's a school for your children, a hospital for your family,
                            or a restaurant for a special occasion—can be overwhelming.
                        </p>
                        <p>
                            That's why we created a platform that makes it easy to discover, compare, and connect with local businesses.
                            Our comprehensive directory features verified businesses, authentic reviews, and detailed information to help you
                            make informed decisions.
                        </p>
                        <p>
                            Today, LocalBiz serves thousands of users and hundreds of businesses, helping communities thrive through better
                            connections and informed choices.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Target className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Our Mission</h3>
                        <p className="text-gray-600">
                            To empower communities by connecting them with trusted local businesses through accurate information and genuine reviews.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                        <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Our Community</h3>
                        <p className="text-gray-600">
                            Thousands of users and hundreds of businesses working together to build stronger local communities.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Award className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Our Values</h3>
                        <p className="text-gray-600">
                            Trust, transparency, and community-first approach in everything we do.
                        </p>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-12 text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
                    <p className="text-lg mb-8 opacity-90">
                        Whether you're looking for services or want to list your business, we're here to help.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/search" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                            Browse Businesses
                        </Link>
                        <Link href="/contact" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
