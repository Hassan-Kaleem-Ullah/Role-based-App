import { useState } from "react";
import { registerUser } from "../services/auth.api";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [inputserror, setInputserror] = useState(false);

  const navigate = useNavigate();

  async function submitHandler(e) {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (!username || !email || !password || !role) {
        setInputserror(true);
        return;
      }

      setInputserror(false);

      const response = await registerUser({
        username,
        email,
        password,
        role,
      });
      navigate("/login");

      console.log(response);
    } catch (error) {
      console.log(error);
      console.log(error.response);
      console.log(error.response?.data);
      setError(error.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0c0d10] px-5 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#141519] shadow-2xl md:grid-cols-2">
        {/* Left Section */}
        <div className="hidden flex-col justify-between bg-[#1b1d22] p-12 md:flex">
          <div className="mt-20">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Your music. Your space.
            </p>

            <h1 className="max-w-sm text-5xl font-semibold leading-tight tracking-tight text-white">
              Discover music beyond boundaries.
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
              Create your account and become part of a platform built for music
              lovers and artists.
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12">
          <div className="mb-9">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Get started
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Enter your details to get started.
            </p>
          </div>

          <form onSubmit={submitHandler} className="flex flex-col gap-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Username
              </label>
              <input
                type="text"
                placeholder="Your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#1d1f24] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 placeholder:text-gray-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Email address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#1d1f24] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 placeholder:text-gray-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#1d1f24] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500 placeholder:text-gray-600"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Account type
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#1d1f24] px-4 py-3 text-sm text-gray-300 outline-none transition focus:border-emerald-500"
              >
                <option value="">Select account type</option>
                <option value="user">Normal User</option>
                <option value="artist">Artist</option>
              </select>
            </div>
            {inputserror && (
              <p className="mt-3 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                Please fill all fields.
              </p>
            )}

            {error && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-3 w-full rounded-lg bg-emerald-500 py-3 text-sm font-semibold text-[#07110d] transition duration-200 hover:bg-emerald-400 active:scale-[0.99]"
            >
              {loading ? "Creating Account...." : "Create Account"}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-500">
            A better listening experience starts here.
          </p>
          <p className="mt-7 text-center text-sm text-gray-400">
            Already have an account?
            <Link
              to="/login"
              className="ml-1 font-semibold text-emerald-400 transition-colors duration-200 hover:text-emerald-300 hover:underline"
            >
              Login Here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
