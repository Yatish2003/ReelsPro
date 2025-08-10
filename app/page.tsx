"use client";

import React, { useEffect, useState } from "react";
import VideoFeed from "./components/VideoFeed";
import { IVideo } from "@/models/Video";
import { apiClient } from "@/lib/api-client";

export default function Home() {
  const [videos, setVideos] = useState<IVideo[]>([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await apiClient.getVideos();
        setVideos(data);
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };

    fetchVideos();
  }, []);

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 p-6 rounded-2xl shadow-lg text-white mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight">🎬 ImageKit ReelsPro</h1>
        <p className="text-lg opacity-90 mt-1">Discover and share creative short videos</p>
      </div>

      {/* Video Feed */}
      <VideoFeed videos={videos} />
    </main>
  );
}
