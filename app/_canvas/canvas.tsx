"use client";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useEffect } from "react";

export default function Canvas() {
  const canvas = useQuery(api.canvas.getCanvas);
  const ensureCanvas = useMutation(api.canvas.ensureCanvas);
  useEffect(() => {
    ensureCanvas();
  }, [ensureCanvas, canvas]);
  return (
    <div>
      <h1>Canvas</h1>

      {JSON.stringify(canvas)}
    </div>
  );
}
