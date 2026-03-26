"use client";
import { useAuth } from "../../../lib/auth-context";
import Sidebar from "../../../components/Sidebar";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function InvoicesPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          {/* Header */}
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-4">
                <h1 className="text-2xl font-semibold text-gray-900">Invoice Management</h1>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-700">Welcome, {user.email}</span>
                  <button
                    onClick={logout}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <div className="px-4 py-6 sm:px-0">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Invoice Management</h2>
                <p className="text-gray-600 mb-6">Create and manage your invoices</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-medium text-gray-900 mb-2">Total Invoiced</h3>
                    <p className="text-sm text-gray-500">All time revenue</p>
                    <div className="mt-4 text-2xl font-bold text-gray-900">$0.00</div>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-medium text-gray-900 mb-2">Pending</h3>
                    <p className="text-sm text-gray-500">Unpaid invoices</p>
                    <div className="mt-4 text-2xl font-bold text-yellow-600">$0.00</div>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-medium text-gray-900 mb-2">Paid</h3>
                    <p className="text-sm text-gray-500">Completed payments</p>
                    <div className="mt-4 text-2xl font-bold text-green-600">$0.00</div>
                  </div>
                </div>
                <button className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">
                  Create New Invoice
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}