import { Link } from "react-router";
import { PageHead } from "../components/PageHead";

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-gradient-to-br from-red-800 via-orange-700 to-amber-600 text-white">
      <PageHead title="Page Not Found" description="The page you are looking for does not exist." />
      <p className="uppercase tracking-[0.3em] text-xs opacity-80">Lost in the savannah</p>
      <h1 className="mt-4">This page doesn't exist</h1>
      <p className="mt-3 opacity-90">The trail you followed leads nowhere. Let's head back to camp.</p>
      <Link
        to="/"
        className="mt-8 px-6 py-3 rounded-full bg-white text-red-800 hover:bg-orange-100 transition-colors"
      >
        Return home
      </Link>
    </div>
  );
}
