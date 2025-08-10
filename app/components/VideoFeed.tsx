import { IVideo } from "@/models/Video";
import VideoComponent from "./VideoComponent";

interface VideoFeedProps {
  videos: IVideo[];
}

export default function VideoFeed({ videos }: VideoFeedProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {videos.map((video) => (
        <div
          key={video._id?.toString()}
          className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <VideoComponent video={video} />
        </div>
      ))}

      {videos.length === 0 && (
        <div className="col-span-full text-center py-16 bg-gray-100 rounded-xl shadow-inner">
          <p className="text-gray-500 text-lg">🚫 No videos found</p>
        </div>
      )}
    </div>
  );
}
