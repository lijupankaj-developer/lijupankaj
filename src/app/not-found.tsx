import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap block">
      <h1>Page not found.</h1>
      <Link className="button" href="/">
        Back to Liju Pankaj
      </Link>
    </main>
  );
}
