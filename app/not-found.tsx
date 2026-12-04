import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <span className="text-8xl font-extrabold text-[var(--color-primary)] opacity-20 select-none">
        404
      </span>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
        Page Not Found
      </h1>
      <p className="text-gray-500 mt-3 max-w-md">
        This page doesn&apos;t exist or was moved. Let&apos;s get you back on track.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Back to Home
        </Link>
        <Link
          href="/hosting/web-hosting"
          className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
        >
          View Hosting Plans
        </Link>
        <Link
          href="https://clients.exohost.com.ng/submitticket.php"
          className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
        >
          Contact Support
        </Link>
      </div>

      <div className="mt-12 text-sm text-gray-400">
        Looking for something specific? Try{" "}
        <Link href="/domain-registration" className="text-[var(--color-primary)] hover:underline">domains</Link>,{" "}
        <Link href="/website-builder" className="text-[var(--color-primary)] hover:underline">site builder</Link>, or{" "}
        <Link href="/whois-lookup" className="text-[var(--color-primary)] hover:underline">WHOIS lookup</Link>.
      </div>
    </main>
  );
}
