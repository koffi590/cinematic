'use client'
import Header from "@/app/components/Header";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Register() {
  // Variables for storing entering datas and handle state
  const route = useRouter();
  const [username, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  // Request executing on the register API route
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await res.json();
    setMessage(data.message);
    if (res.ok) {
      route.push('/auth/login');
    }
  };
  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-secondary rounded-lg cinema-border p-8 cinema-glow">
          <h1 className="text-3xl font-bold text-light mb-6 text-center">Register</h1>
          <form action="" onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label htmlFor="username" className="block text-light mb-2 font-medium">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={username}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
                placeholder="Choose a username"
              />
            </div>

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
                placeholder="Create a password"
              />
            </div>

             {message && <p className="text-red-500 mb-2">{message}</p>}
            <button
              type="submit"
              className="w-full bg-accent text-light py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold cinema-glow hover-glow"
            >
              Register
             
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-muted">
              Already have an account ?{' '}
              <Link href="/auth/login" className="text-gold hover:text-accent transition-colors font-semibold">
                Login
              </Link>
            </p>
          </div>

          <div className="mt-4 text-center">
            <p className="text-muted text-xs">
              By creating an account, you agree to our{' '}
              <Link href="/terms" className="text-gold hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}