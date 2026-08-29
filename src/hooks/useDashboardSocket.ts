import { useEffect } from "react";

export const useDashboardSocket = (onMessage: any) => {
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8000/ws/dashboard");

    ws.onopen = () => console.log("Socket connected");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      onMessage(data);
    };

    ws.onerror = (err) => console.log("Socket error", err);

    ws.onclose = () => console.log("Socket closed");

    return () => ws.close();
  }, []);
};