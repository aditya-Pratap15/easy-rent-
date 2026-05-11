import { useState } from "react";
import { useNavigate } from "react-router";
import { loginUser } from "../../utils/localData";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    // Simple mock login
    if (email && password) {
      loginUser({ email, name: email.split('@')[0] });
      navigate("/dashboard");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFCF9] flex items-center justify-center px-4 font-inter">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-[#E7E5E0]">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EA580C] text-white text-xl font-bold mb-4">
            ER
          </div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Welcome Back</h1>
          <p className="text-[#78716C] text-sm mt-2">Sign in to manage your rentals</p>
        </div>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#57534E] mb-1.5">Email Address</label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-[#E7E5E0] focus:border-[#EA580C] focus:ring-1 focus:ring-[#EA580C] outline-none transition-all text-sm"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#57534E] mb-1.5">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-[#E7E5E0] focus:border-[#EA580C] focus:ring-1 focus:ring-[#EA580C] outline-none transition-all text-sm"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold py-3 rounded-xl transition-all shadow-sm mt-4"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-[#78716C]">
            Don't have an account?{" "}
            <a href="/account/signup" className="text-[#EA580C] font-bold hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
