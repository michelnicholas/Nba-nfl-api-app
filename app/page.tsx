"use client";

import NavBar from "@/components/NavBar";
import SafeImage from "@/components/SafeImage";

export default function Home() {
  const articles = [
    {
      title: "The Evolution of NBA Offensive Strategies",
      excerpt:
        "How the 3-point revolution has transformed the modern NBA game...",
      author: "Mike Johnson",
      date: "November 4, 2025",
      readTime: "5 min read",
      category: "Analysis",
      image: "/blog/article1.jpg",
    },
    {
      title: "Rising Stars: Next Generation of NBA Talent",
      excerpt: "Meet the rookies who are making waves in their debut season...",
      author: "Sarah Williams",
      date: "November 3, 2025",
      readTime: "4 min read",
      category: "Players",
      image: "/blog/article2.jpg",
    },
    {
      title: "Championship Contenders Power Rankings",
      excerpt:
        "Breaking down the top teams vying for the NBA title this season...",
      author: "James Chen",
      date: "November 2, 2025",
      readTime: "6 min read",
      category: "Rankings",
      image: "/blog/article3.jpg",
    },
  ];

  return (
    <>
      <NavBar />
      <main className="pt-12">
        {/* Hero Section */}
        <div className="bg-linear-to-b from-indigo-100/20 to-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  NBA Stats & Analysis Hub
                </h1>
                <div className="mt-4 flex flex-wrap gap-3 justify-center md:justify-start">
                  <a
                    href="/teams"
                    className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500"
                  >
                    View Teams
                  </a>
                  <a
                    href="/standings"
                    className="text-sm font-semibold text-gray-900"
                  >
                    See Standings →
                  </a>
                </div>
              </div>
              <div className="w-full md:w-auto">
                <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg">
                  <div className="p-4">
                    <div className="w-full max-w-[200px] mx-auto aspect-square bg-gray-800 rounded flex items-center justify-center text-white/50 text-sm">
                      Quick Stats
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Section */}
        <div className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Latest NBA Insights
              </h2>
              <p className="mt-2 text-lg leading-8 text-gray-600">
                Expert analysis, game breakdowns, and trending NBA stories.
              </p>
            </div>
            <div className="mx-auto mt-16 grid max-w-2xl auto-rows-fr grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {articles.map((article) => (
                <article
                  key={article.title}
                  className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 px-8 pb-8 pt-80 sm:pt-48 lg:pt-80"
                >
                  <div className="absolute inset-0 -z-10 h-full w-full">
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 -z-10 bg-linear-to-t from-gray-900 via-gray-900/40" />
                  <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-inset ring-gray-900/10" />

                  <div className="flex flex-wrap items-center gap-y-1 overflow-hidden text-sm leading-6 text-gray-300">
                    <time dateTime={article.date} className="mr-8">
                      {article.date}
                    </time>
                    <div className="-ml-4 flex items-center gap-x-4">
                      <svg
                        viewBox="0 0 2 2"
                        className="-ml-0.5 h-0.5 w-0.5 flex-none fill-white/50"
                      >
                        <circle cx={1} cy={1} r={1} />
                      </svg>
                      <div className="flex gap-x-2.5">{article.readTime}</div>
                    </div>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-white">
                    <a href="#">
                      <span className="absolute inset-0" />
                      {article.title}
                    </a>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
