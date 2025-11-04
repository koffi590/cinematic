import Link from "next/link";
import Header from "./components/Header";
import { FaRegStar, FaComments } from "react-icons/fa";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { cookies } from 'next/headers';

export default async function Home() {
  const cookieStore = cookies();
  const token = (await cookieStore).get('token');
  console.log(token?.value)
  const isLoggedIn = !token;
  console.log(isLoggedIn)


  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <section className="text-center py-16">
          <h1 className="text-5xl md:text-6xl font-bold text-light mb-6 leading-tight">
            Movie Reviews{' '}
            <span className="red-text bg-red-600 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>

          <p className="text-xl text-muted mb-8 max-w-2xl mx-auto leading-relaxed">
            Dive into the world of cinema. Rate, review and share your favorite movies with a passionate community of film lovers.
          </p>
          {isLoggedIn ? (
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link className="bg-accent text-light px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-semibold text-lg cinema-glow hover-glow" href="/movies">
                Explore Movies
              </Link>
              <Link
                href="/auth/register"
                className="bg-secondary text-light px-8 py-4 rounded-lg hover:bg-muted transition-colors border border-muted font-semibold text-lg"
              >
                Create Account
              </Link>
            </div>
          ) : (<div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link className="bg-accent text-light px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-semibold text-lg cinema-glow hover-glow" href="/movies">
              Explore movies
            </Link>
          </div>)}

        </section>

        <section className="grid md:grid-cols-3 gap-8 py-16">
          <div className="bg-secondary p-8 rounded-lg cinema-border hover-glow transition-all group">
            <div className="flex justify-center text-4xl gold-text mb-4">
              <FaRegStar color="red" />
            </div>
            <h3 className="text-2xl font-semibold text-light mb-4 text-center">Rate Movies</h3>
            <p className="text-muted leading-relaxed text-center">
              Rate from 1 to 5 stars and share your opinion on the latest releases
            </p>
          </div>

          <div className="bg-secondary p-8 rounded-lg cinema-border hover-glow transition-all group">
            <div className="flex justify-center text-4xl gold-text mb-4">
              <FaComments color="red" />
            </div>
            <h3 className="text-2xl font-semibold text-light mb-4 text-center">Write Reviews</h3>
            <p className="text-muted leading-relaxed text-center">
              Share your detailed analysis and discuss with other movie enthusiasts
            </p>
          </div>

          <div className="bg-secondary p-8 rounded-lg cinema-border hover-glow transition-all group">
            <div className="flex justify-center text-4xl gold-text mb-4">
              <MdOutlineFavoriteBorder color="red" />
            </div>
            <h3 className="text-2xl font-semibold text-light mb-4 text-center">Build Favorites</h3>
            <p className="text-muted leading-relaxed text-center">
              Create your personal collection of favorite movies and access them easily
            </p>
          </div>
        </section>
        <section className="text-center py-16 border-t border-muted mt-8">
          <h2 className="text-3xl font-bold text-light mb-4">
            Ready to join the adventure?
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            Thousands of movies are waiting for you. Join our community today!
          </p>
          {isLoggedIn ? (
            <Link
            href="/auth/register"
            className="bg-gold text-primary px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-bold text-lg cinema-glow"
          >
            Get Started Now
          </Link>
          ):(
            <Link
            href="/movies"
            className="bg-gold text-primary px-8 py-4 rounded-lg hover:bg-opacity-90 transition-colors font-bold text-lg cinema-glow"
          >
            Get Started Now
          </Link>
          )}
          
        </section>
      </main>

      <footer className="bg-secondary border-t border-muted py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted">
            © 2025 My Rotten Tomatoes. All rights reserved.
            <span className="gold-text ml-2">Cinema as you've never seen it before.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}