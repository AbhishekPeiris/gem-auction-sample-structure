import Badge from "../../../components/ui/Badge";

export default function StreamPlayer({ streamUrl, status }) {
  const isLive = status === "LIVE";

  return (
    <div className="card space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Live Stream</h3>
        <Badge variant={isLive ? "danger" : "default"}>
          {isLive ? "LIVE" : "OFFLINE"}
        </Badge>
      </div>

      <div className="rounded-xl overflow-hidden bg-black aspect-video">
        {/* For MVP: iframe for HLS player / YouTube / etc */}
        {/* Replace with hls.js/react-player later */}
        {streamUrl ? (
          <iframe
            title="stream"
            src={streamUrl}
            className="w-full h-full"
            allow="autoplay; fullscreen"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            Stream URL not available
          </div>
        )}
      </div>

      <p className="text-sm text-gray-500">
        Streaming auctions show extra features (chat, live video, realtime
        bidding).
      </p>
    </div>
  );
}
