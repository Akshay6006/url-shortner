"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");

  async function shortenUrl() {
    const res = await fetch("/api/shorten", {
      method: "POST",
      body: JSON.stringify({ url }),
    });

    const data = await res.json();
    setShort(data.shortUrl);
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-4">URL Shortener</h1>

      <input
        type="text"
        placeholder="Enter URL to shorten"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="border p-2 w-full"
      />

      <button
        onClick={shortenUrl}
        className="bg-blue-600 text-white p-2 mt-3"
      >
        Shorten
      </button>

      {short && (
        <p className="mt-4 text-lg">
          Short URL:{" "}
          <a className="text-blue-600 underline" href={short}>
            {short}
          </a>
        </p>
      )}
    </div>
  );
}
