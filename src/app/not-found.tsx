import Link from "next/link";

export default function NotFound() {
  return (
    <section id="enquiry" className="container-x py-24 text-center">
      <h1 className="text-3xl font-bold text-plum-700">Page not found</h1>
      <p className="mt-4">The page you were looking for does not exist.</p>
      <Link href="/courses" className="btn btn-primary mt-8">Browse courses</Link>
    </section>
  );
}
