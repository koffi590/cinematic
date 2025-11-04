'use client'
import Header from "../../components/Header";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  // Variables for storing entering datas and handle state
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Request executing on the login API route
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      
      console.log(data)
      // Redirect to homepage or dashboard depending on user's role
      if (data.user.role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/');
    }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  

  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-secondary rounded-lg cinema-border p-8 cinema-glow">
          <h1 className="text-3xl font-bold text-light mb-6 text-center">Login</h1>
          <form action="" onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-light mb-2 font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-light mb-2 font-medium">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
                placeholder="Your password"
              />
            </div>
             {error && <p className="text-red-500 mb-2">{error}</p>}
            <button
              type="submit"
              className="w-full bg-accent text-light py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold cinema-glow hover-glow"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-muted">
              Don't have an account?{' '}
              <Link href="/auth/register" className="text-gold hover:text-accent transition-colors font-semibold">
                Sign Up
              </Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link href="/auth/forgot-password" className="text-muted hover:text-gold transition-colors text-sm">
              Forgot your password?
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}