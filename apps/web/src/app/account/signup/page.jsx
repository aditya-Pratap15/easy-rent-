import { useState } from "react";
import { useNavigate } from "react-router";
import { loginUser } from "../../utils/localData";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    if (name && email && password) {
      loginUser({ name, email });
      navigate("/dashboard");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFCF9] flex items-center justify-center px-4 font-inter">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-[#E7E5E0]">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EA580C] text-white text-xl font-bold mb-4">
            ER
          </div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Create Account</h1>
          <p className="text-[#78716C] text-sm mt-2">Join India's largest equipment network</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#57534E] mb-1.5">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-[#E7E5E0] focus:border-[#EA580C] focus:ring-1 focus:ring-[#EA580C] outline-none transition-all text-sm"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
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
            Sign Up
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-[#78716C]">
            Already have an account?{" "}
            <a href="/account/signin" className="text-[#EA580C] font-bold hover:underline">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
