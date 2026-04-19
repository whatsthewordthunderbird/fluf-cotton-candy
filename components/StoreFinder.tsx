"use client";

import { useState } from "react";
import { getNearestStores } from "@/lib/stores";

type NearbyStore = ReturnType<typeof getNearestStores>[number];

export default function StoreFinder() {
  const [zip, setZip] = useState("");
  const [results, setResults] = useState<NearbyStore[] | null>(null);
  const [showMore, setShowMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function geocodeAndSearch(query: string) {
    setLoading(true);
    setError("");
    setResults(null);
    try {
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&key=${apiKey}`
      );
      const data = await res.json();
      if (data.status !== "OK" || !data.results[0]) {
        setError("Couldn't find that location. Try a different zip code.");
        return;
      }
      const { lat, lng } = data.results[0].geometry.location;
      setShowMore(false);
      setResults(getNearestStores(lat, lng, 13));
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleZipSearch(e: React.SyntheticEvent) {
    e.preventDefault();
    if (!zip.trim()) return;
    geocodeAndSearch(zip.trim());
  }

  function handleGeolocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError("");
    setResults(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setShowMore(false);
        setResults(getNearestStores(pos.coords.latitude, pos.coords.longitude, 13));
        setLoading(false);
      },
      () => {
        setError("Unable to get your location. Try entering a zip code instead.");
        setLoading(false);
      }
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Search bar */}
      <form onSubmit={handleZipSearch} className="flex gap-3 mb-4">
        <input
          type="text"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          placeholder="Enter zip code"
          maxLength={10}
          className="flex-1 bg-black/5 border border-black/20 rounded-full px-5 py-3 text-black placeholder-black/30 text-sm focus:outline-none focus:border-black/50"
        />
        <button
          type="submit"
          className="bg-black text-white font-bold px-6 py-3 rounded-full text-sm hover:bg-black/80 transition-colors duration-150 whitespace-nowrap"
        >
          Find Stores
        </button>
      </form>

      {/* Location button */}
      <button
        onClick={handleGeolocation}
        className="flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors duration-150 mb-10"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
        Use my current location
      </button>

      {/* Loading */}
      {loading && (
        <p className="text-black/40 text-sm text-center">Searching...</p>
      )}

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm text-center">{error}</p>
      )}

      {/* Results */}
      {results && (
        <div className="flex flex-col gap-4">
          {results.length === 0 ? (
            <p className="text-black/40 text-sm text-center">No stores found near that location.</p>
          ) : (
            <>
              <p className="text-xs font-bold tracking-[0.25em] uppercase text-black/40">Closest 3 Locations</p>
            {results.slice(0, 3).map((store, i) => {
              const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                `${store.address}, ${store.city}, ${store.state} ${store.zip}`
              )}`;
              return (
                <div
                  key={i}
                  className="flex items-start justify-between gap-4 bg-black/5 border border-black/10 rounded-2xl px-6 py-5"
                >
                  <div>
                    <p className="text-xs text-black/40 uppercase tracking-widest mb-1">{store.chain}</p>
                    <p className="font-bold text-black">{store.address}</p>
                    <p className="text-sm text-black/50 mb-3">{store.city}, {store.state} {store.zip}</p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold bg-black text-white px-4 py-2 rounded-full hover:bg-black/80 transition-colors duration-150"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                        <circle cx="12" cy="9" r="2.5"/>
                      </svg>
                      Get Directions
                    </a>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-2xl font-black text-black">{store.miles.toFixed(1)}</p>
                    <p className="text-xs text-black/40">miles away</p>
                  </div>
                </div>
              );
            })}

              {/* See More */}
              {results.length > 3 && !showMore && (
                <button
                  onClick={() => setShowMore(true)}
                  className="text-sm font-bold text-black/50 hover:text-black underline underline-offset-4 transition-colors duration-150 text-left mt-2"
                >
                  See More Locations
                </button>
              )}

              {/* Expanded results */}
              {showMore && (
                <>
                  <p className="text-xs font-bold tracking-[0.25em] uppercase text-black/40 mt-4">More Locations Nearby</p>
                  {results.slice(3).map((store, i) => {
                    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                      `${store.address}, ${store.city}, ${store.state} ${store.zip}`
                    )}`;
                    return (
                      <div
                        key={i}
                        className="flex items-start justify-between gap-4 bg-black/5 border border-black/10 rounded-2xl px-6 py-5"
                      >
                        <div>
                          <p className="text-xs text-black/40 uppercase tracking-widest mb-1">{store.chain}</p>
                          <p className="font-bold text-black">{store.address}</p>
                          <p className="text-sm text-black/50 mb-3">{store.city}, {store.state} {store.zip}</p>
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-bold bg-black text-white px-4 py-2 rounded-full hover:bg-black/80 transition-colors duration-150"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                              <circle cx="12" cy="9" r="2.5"/>
                            </svg>
                            Get Directions
                          </a>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-2xl font-black text-black">{store.miles.toFixed(1)}</p>
                          <p className="text-xs text-black/40">miles away</p>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
