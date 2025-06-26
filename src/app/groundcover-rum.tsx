"use client";

import groundcover from "@groundcover/browser";
import { useEffect } from "react";

groundcover.init();

export function GroundcoverRum() {
  useEffect(() => {
    const initializeGroundcover = async () => {
      const response = await fetch("/api/rum-config");
      const config = await response.json();
      groundcover.updateConfig(config);
    };

    initializeGroundcover();
  }, []);

  return null;
}
