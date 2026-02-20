'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { isAdminAuthenticated, addBusiness, getCategoriesWithCounts } from '@/lib/storage';
import { DEFAULT_WORKING_HOURS, PRICE_RANGES } from '@/lib/constants';
import { ChevronLeft, Plus, Save } from 'lucide-react';

export default function AddBusinessPage() {
    const router = useRouter();
    const [categories, setCategories] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        description: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        latitude: 12.9716,
        longitude: 77.5946,
        priceRange: '$$' as any,
        featured: false,
        verified: false,
    });

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            router.push('/admin');
            return;
        }
        setCategories(getCategoriesWithCounts());
    }, [router]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        addBusiness({
            name: formData.name,
            category: formData.category,
            description: formData.description,
            phone: formData.phone,
            email: formData.email,
            address: formData.address,
            location: {
                latitude: formData.latitude,
                longitude: formData.longitude,
                city: formData.city,
            },
            images: [],
            workingHours: DEFAULT_WORKING_HOURS,
            priceRange: formData.priceRange,
            featured: formData.featured,
            verified: formData.verified,
        });

        alert('Business added successfully!');
        router.push('/admin/dashboard/manage');
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="fixed left-0 top-0 h-full w-64 bg-gray-900 text-white p-6">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold">LocalBiz Admin</h1>
                </div>
                <Link href="/admin/dashboard" className="flex items-center px-4 py-3 hover:bg-gray-800 rounded-lg transition">
                    <ChevronLeft className="w-5 h-5 mr-3" />
                    Back to Dashboard
                </Link>
            </div>

            {/* Main Content */}
            <div className="ml-64 p-8">
                <div className="max-w-4xl">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">Add New Business</h2>
                        <p className="text-gray-600 mt-1">Fill in the details to add a new business listing</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Business Name *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Category *</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Description *</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={4}
                                    className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                    required
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Phone *</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Email *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Address *</label>
                                    <input
                                        type="text"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">City *</label>
                                    <input
                                        type="text"
                                        value={formData.city}
                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                        className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Price Range</label>
                                <select
                                    value={formData.priceRange}
                                    onChange={(e) => setFormData({ ...formData, priceRange: e.target.value as any })}
                                    className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
                                >
                                    {PRICE_RANGES.map(range => (
                                        <option key={range.value} value={range.value}>{range.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex gap-6">
                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={formData.featured}
                                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                        className="w-5 h-5 text-blue-600"
                                    />
                                    <span className="ml-2 font-medium">Featured Business</span>
                                </label>

                                <label className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={formData.verified}
                                        onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
                                        className="w-5 h-5 text-blue-600"
                                    />
                                    <span className="ml-2 font-medium">Verified Business</span>
                                </label>
                            </div>

                            <div className="flex gap-4 pt-6">
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center"
                                >
                                    <Save className="w-5 h-5 mr-2" />
                                    Add Business
                                </button>
                                <button
                                    type="button"
                                    onClick={() => router.back()}
                                    className="px-8 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
