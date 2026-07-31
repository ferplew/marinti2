import { Link } from "react-router-dom";
import { notFound } from "@/content/site";

const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
    <p className="font-mono text-sm uppercase tracking-[0.2em] text-erro">
      status // {notFound.code}
    </p>
    <h1 className="mt-4 max-w-xl font-display text-3xl font-bold md:text-4xl">{notFound.title}</h1>
    <p className="mt-3 max-w-md text-neblina">{notFound.description}</p>
    <Link
      to="/"
      className="mt-8 inline-flex items-center gap-3 rounded-lg bg-sinal px-6 py-3.5 font-semibold text-sinal-escuro transition-transform duration-micro ease-marin hover:scale-[1.02]"
    >
      {notFound.cta}
      <span aria-hidden="true">→</span>
    </Link>
  </main>
);

export default NotFound;
