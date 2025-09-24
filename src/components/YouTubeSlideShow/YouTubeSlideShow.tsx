// // Server component — runs on the server and fetches playlist data
// import React from "react";
// import {
//   YouTubePlaylistItem,
//   YouTubePlaylistItemsResponse,
// } from "Types/YoutubePlaylist";
// import YouTubeSlideShowClient from "./YouTubeSlideShowClient";

// interface VideoItem {
//   id: string;
//   title: string;
//   description: string;
//   thumbnail: string;
// }

// async function fetchPlaylist(): Promise<VideoItem[]> {
//   const playlistId = "PL1Vp4zNVZRKxAva1v8r6uw6qPtWeOqc8q";
//   const apiKey = process.env.LINAR_YOUTUBE; // keep this server-side

//   if (!apiKey) {
//     console.warn("YouTube API key missing (process.env.LINAR_YOUTUBE).");
//     return [];
//   }

//   let allVideos: VideoItem[] = [];
//   let nextPageToken = "";

//   try {
//     do {
//       const params = new URLSearchParams({
//         part: "snippet",
//         maxResults: "50",
//         playlistId,
//         key: apiKey,
//       });
//       if (nextPageToken) params.set("pageToken", nextPageToken);

//       const url = `https://www.googleapis.com/youtube/v3/playlistItems?${params.toString()}`;

//       // server-side fetch. choose cache mode you want (no-store for fresh data)
//       const res = await fetch(url, { cache: "no-store" });

//       // If non-OK, log and break
//       if (!res.ok) {
//         const errBody = await res.text().catch(() => null);
//         console.error("YouTube API returned non-OK:", res.status, errBody);
//         break;
//       }

//       const data = (await res.json()) as YouTubePlaylistItemsResponse | any;

//       // Defensive check: if items is missing or not array, break
//       if (!data || !Array.isArray(data.items)) {
//         console.warn("YouTube API returned no items or unexpected shape:", data);
//         break;
//       }

//       const items: VideoItem[] = data.items.map((item: YouTubePlaylistItem) => ({
//         id: item.snippet?.resourceId?.videoId ?? "",
//         title: item.snippet?.title ?? "",
//         description: item.snippet?.description ?? "",
//         thumbnail:
//           item.snippet?.thumbnails?.maxres?.url ||
//           item.snippet?.thumbnails?.high?.url ||
//           item.snippet?.thumbnails?.default?.url ||
//           "",
//       }));

//       // Filter out any entries missing id
//       allVideos.push(...items.filter((v) => v.id));

//       nextPageToken = data.nextPageToken || "";
//     } while (nextPageToken);
//   } catch (err) {
//     console.error("Error fetching YouTube playlist:", err);
//   }

//   return allVideos;
// }

// export default async function YouTubeSlideShow() {
//   const videos = await fetchPlaylist();
//   // render client component with fetched videos
//   return <YouTubeSlideShowClient videos={videos} />;
// }
