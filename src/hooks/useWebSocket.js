import { useEffect, useRef } from "react";
import { useAuctionStore } from "../store/rootStore";

export const useWebSocket = (auctionId) => {
    const wsRef = useRef(null);
    const addBid = useAuctionStore((state) => state.addBid);

    useEffect(() => {
        if (!auctionId) return;

        const ws = new WebSocket(
            `${import.meta.env.VITE_WS_URL}/ws/auctions/${auctionId}`
        );

        wsRef.current = ws;

        ws.onopen = () => {
            console.log("WebSocket Connected");
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);

            if (data.type === "NEW_BID") {
                addBid(data.payload);
            }
        };

        ws.onerror = (error) => {
            console.error("WebSocket Error:", error);
        };

        ws.onclose = () => {
            console.log("WebSocket Disconnected");
        };

        return () => {
            ws.close();
        };
    }, [auctionId, addBid]);

    return wsRef.current;
};