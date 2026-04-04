import { generatePageMetadata } from "@/lib/metadata";

export const metadata = generatePageMetadata({
  title: "Home",
  description:
    "Welcome to My App – the fastest way to build scalable products.",
  canonicalPath: "/",
});

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-5xl font-bold tracking-tight">Welcome to My App</h1>
      <p className="max-w-lg text-lg text-slate-600">
        A scalable Next.js starter with first-class SEO support.
      </p>
    </main>
  );
}
