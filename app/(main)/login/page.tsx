import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';

export const metadata = {
    title: "Log In | Xpertance",
    description: "Log in to your Xpertance dashboard."
};

export default function LoginPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />
            <main className="flex-1 flex items-center justify-center py-24 px-4 bg-gradient-to-br from-indigo-50/50 to-purple-50/50">
                <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                        <p className="text-gray-500">Enter your credentials to access your account.</p>
                    </div>

                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 outline-none transition-all" placeholder="john@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input type="password" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-600 outline-none transition-all" placeholder="••••••••" />
                        </div>

                        <div className="pt-2 flex flex-col gap-4">
                            <button type="button" className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg shadow-indigo-500/30">
                                Login
                            </button>
                            <button type="button" className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm">
                                Forgot Password?
                            </button>
                        </div>
                    </form>

                    <p className="text-center mt-8 text-gray-500 text-sm">
                        Don't have an account? <Link href="/signup" className="text-indigo-600 hover:underline font-semibold">Sign up</Link>
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
