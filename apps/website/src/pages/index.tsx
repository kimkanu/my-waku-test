import { Suspense } from "react";
import { Link } from "waku";
import { Counter } from "../components/counter";
import { Fate1 } from "../components/fate-1";
import { FateProvider } from "../components/fate-provider";

export default async function HomePage() {
  const data = await getData();

  return (
    <div>
      <title>{data.title}</title>
      <h1 className="text-4xl font-bold tracking-tight">{data.headline}</h1>
      <p>{data.body}</p>
      <Counter />
      <FateProvider>
        <Suspense fallback={<p>Loading viewer…</p>}>
          <Fate1 />
        </Suspense>
      </FateProvider>
      <Link to="/about" className="mt-4 inline-block underline">
        About page
      </Link>
    </div>
  );
}

const getData = async () => {
  const data = {
    title: "Waku",
    headline: "Waku",
    body: "Hello world!",
  };

  return data;
};

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
