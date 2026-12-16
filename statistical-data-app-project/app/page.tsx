import Link from "next/link";

export default function Home() {
  return (
   <section className="min-h-screen bg-mauve-100 flex flex-col items-center justify-center gap-3">
      <h1 className="text-5xl pb-2 text-mauve-400">Welcome to Statistics App</h1>
      <div>

          <Link 
            href='/analytics'
            className="px-5 py-2 text-xl inline-block border rounded-xl text-mauve-400  shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] cursor-pointer transition duration-400 hover:text-stone-800">
            Run App
          </Link>
      </div>
   </section>
  );
}
