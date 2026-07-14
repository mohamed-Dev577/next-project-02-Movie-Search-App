import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>🎬 Movie Search App</h1>

      <p>Search for your favorite movies.</p>

      <Link href="/movie-search">
        Start Searching
      </Link>
    </div>
  );
}