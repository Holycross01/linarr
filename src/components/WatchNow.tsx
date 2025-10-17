"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { ChevronLeft, ChevronRight, Youtube } from "lucide-react";


function WatchNowComp() {
    const [playlists, setPlaylists] = useState<any[]>([]);
  const [shorts, setShorts] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [shortsPage, setShortsPage] = useState(0);

  const apiKey = process.env.NEXT_PUBLIC_LINAR_YOUTUBE;
  const channelId = "UCA_31b1CIuca8EIspslY4dw"; // Linar Studios Channel ID
  const videosPerPage = 5;
  const shortsPerPage = 6;

  // ✅ Fetch playlists
  async function fetchPlaylists() {
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/playlists?part=snippet&maxResults=25&channelId=${channelId}&key=${apiKey}`
      );
      const data = await res.json();
      setPlaylists(data.items || []);
    } catch (err) {
      console.error("Error fetching playlists:", err);
    }
  }

  // ✅ Fetch Shorts (videos containing “shorts”)
  async function fetchShorts() {
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=30&type=video&key=${apiKey}`
      );
      const data = await res.json();
      const shortsData = data.items.filter((item: any) =>
        item.snippet.title.toLowerCase().includes("shorts")
      );
      setShorts(shortsData);
    } catch (err) {
      console.error("Error fetching shorts:", err);
    }
  }

  useEffect(() => {
    fetchPlaylists();
    fetchShorts();
  }, []);

  // ✅ Pagination logic
  const paginatedPlaylists = playlists.slice(
    page * videosPerPage,
    (page + 1) * videosPerPage
  );

  const paginatedShorts = shorts.slice(
    shortsPage * shortsPerPage,
    (shortsPage + 1) * shortsPerPage
  );




  return(
       <>
      {/* Breadcrumb */}
      <Breadcrumb
        pageName="Watch Now"
        description="Watch our latest videos and stay updated with our newest content."
      />

      {/* Hero Banner */}
      <section className="bg-[#D4AF37] text-white py-24 text-center">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Watch Linar Studios in Action
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            Step into the vibrant world of Linarnimation TV. From hilarious cartoon
            comedy capturing everyday African wahala, to family dramas that tug at
            your heart, this is where Africa’s stories come alive in 3D.
          </p>
        </div>
      </section>

      {/* Featured Animation */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Featured Animation of the Month
          </h2>
          <div className="w-full aspect-video max-w-5xl mx-auto rounded-lg overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/qSWrqCeTSCk"
              title="Featured Animation"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Playlists */}
      <section className="py-16">
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Playlists
          </h2>

          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                <ChevronLeft />
              </button>

              {/* Responsive video grid */}
              <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 flex-1">
                {paginatedPlaylists.map((playlist) => (
                  <motion.div
                    key={playlist.id}
                    whileHover={{ scale: 1.05 }}
                    whileInView={{ opacity: [0, 1], y: [30, 0] }}
                    transition={{ duration: 0.4 }}
                    className="aspect-video rounded-lg overflow-hidden shadow-lg cursor-pointer"
                  >
                    <iframe
                      src={`https://www.youtube.com/embed?listType=playlist&list=${playlist.id}`}
                      title={playlist.snippet.title}
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() =>
                  setPage((prev) =>
                    (prev + 1) * videosPerPage < playlists.length ? prev + 1 : prev
                  )
                }
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Shorts */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Shorts
          </h2>

          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                onClick={() => setShortsPage((prev) => Math.max(prev - 1, 0))}
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                <ChevronLeft />
              </button>

              {/* Responsive shorts grid */}
              <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 flex-1">
                {paginatedShorts.map((short) => (
                  <motion.div
                    key={short.id.videoId}
                    whileHover={{ scale: 1.08 }}
                    whileInView={{ opacity: [0, 1], y: [20, 0] }}
                    transition={{ duration: 0.3 }}
                    className="rounded-lg overflow-hidden shadow-lg cursor-pointer aspect-[9/16]"
                  >
                    <iframe
                      src={`https://www.youtube.com/embed/${short.id.videoId}`}
                      title={short.snippet.title}
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() =>
                  setShortsPage((prev) =>
                    (prev + 1) * shortsPerPage < shorts.length ? prev + 1 : prev
                  )
                }
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Subscribe Button */}
      <section className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <a
          href="https://www.youtube.com/@linarnimationtv"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-full shadow-lg hover:bg-red-700 transition 
                     md:px-6 md:py-3 md:text-base
                     sm:px-4 sm:py-2 sm:text-sm
                     max-sm:!px-3 max-sm:!py-3 max-sm:rounded-full"
        >
          {/* Icon on small screens, full text on larger */}
          <span className="hidden sm:inline">Subscribe on YouTube</span>
          <Youtube className="sm:hidden h-6 w-6" />
        </a>
      </section>
    </>
  )
}   

export default WatchNowComp;