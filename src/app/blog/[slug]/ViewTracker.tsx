"use client";
import { useEffect } from "react";
import { apiPost, API_BASE } from "@/lib/api";

/** Records one view per device per day for the admin statistics. Renders nothing. */
export default function ViewTracker({ blogId }: { blogId: number }) {
  useEffect(() => {
    try {
      let device = localStorage.getItem("deviceId");
      if (!device) {
        device = `device_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
        localStorage.setItem("deviceId", device);
      }
      const key = `viewed_${blogId}_${device}`;
      const today = new Date().toDateString();
      if (localStorage.getItem(key) === today) return;
      apiPost(`${API_BASE}/views`, { blog: blogId, device })
        .then(() => localStorage.setItem(key, today))
        .catch(() => {});
    } catch {
      // Private browsing or blocked storage: skip the count
    }
  }, [blogId]);

  return null;
}
