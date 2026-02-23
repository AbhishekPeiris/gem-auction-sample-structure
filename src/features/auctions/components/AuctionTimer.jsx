import { useEffect, useMemo, useState } from "react";

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function AuctionTimer({ endTime }) {
  const end = useMemo(() => new Date(endTime).getTime(), [endTime]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, end - now);

  const seconds = Math.floor(diff / 1000) % 60;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const hours = Math.floor(diff / (1000 * 60 * 60));

  const ended = diff === 0;

  return (
    <div className="card flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">Time Remaining</p>
        <p className="text-2xl font-semibold">
          {ended ? "00:00:00" : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`}
        </p>
      </div>

      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${
          ended ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
        }`}
      >
        {ended ? "Ended" : "Live"}
      </span>
    </div>
  );
}
