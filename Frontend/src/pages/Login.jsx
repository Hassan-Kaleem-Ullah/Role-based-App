import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../services/auth.api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [data, setData] = useState("");
  const [password, setPassword] = useState("");
  const [inputError, setInputError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { checkAuth } = useContext(AuthContext);

  async function submitHandler(e) {
    e.preventDefault();

    if (!data || !password) {

      setInputError(true);

      setTimeout(() => {
        setInputError(false);
        
      }, 3000);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await loginUser({
        identifier: data,
        password,
      });

      await checkAuth();

      if (response.role === "artist") {
        navigate("/artistDash");
      } else {
        navigate("/userDash");
      }
    } catch (error) {
      setError(error.response?.data?.msg || "Login failed. Please try again.");
      
      setTimeout(() => {
        setError('');
        
      }, 3000);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0c0d10] px-5 py-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#141519] shadow-2xl md:grid-cols-2">
        {/* Left Panel */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#18251f] to-[#111316] p-10">
          <div>
            <div className="mt-20">
              <h1 className="text-4xl font-bold leading-tight text-white">
                Your music.
                <br />
                Your world.
              </h1>
              <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
                Sign in and get back to the music you love. Your next favorite
                track is waiting.
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12">
          <div className="mb-9">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Welcome Back
            </p>
            <h1 className="text-3xl font-bold text-white">
              Login to your account
            </h1>
            <p className="mt-3 text-sm text-gray-400">
              Enter your credentials to continue.
            </p>
          </div>

          <form onSubmit={submitHandler} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-300">
                Username or Email
              </label>
              <input
                onChange={(e) => {
                  setData(e.target.value);
                }}
                type="text"
                placeholder="Enter username or email"
                className="w-full rounded-lg border border-white/10 bg-[#1c1e23] px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/10"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-300">
                Password
              </label>
              <input
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-lg border border-white/10 bg-[#1c1e23] px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-gray-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/10"
              />
            </div>
            {inputError && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                Please enter your username/email and password.
              </p>
            )}
            {error && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-emerald-500 py-3 font-semibold text-[#07110c] transition-all duration-200 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98]"
            >
              {loading ? 'Signing In' : 'Sign In'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-400">
            Don't have an account?
            <Link
              to="/"
              className="ml-1 font-semibold text-emerald-400 transition-colors duration-200 hover:text-emerald-300 hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
