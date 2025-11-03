import { useState, useEffect } from "react";
import { WindowDimensions, Device } from "./shared";

function getWindowDimensions(hasWindow: boolean): WindowDimensions {
  const width = hasWindow ? window.innerWidth : 0;
  const height = hasWindow ? window.innerHeight : 0;
  let device;

  if (width <= 375) {
    device = Device.MOBILE;
  } else if (width <= 768) {
    device = Device.TABLET;
  } else {
    device = Device.DESKTOP;
  }

  return {
    width,
    height,
    device,
  };
}

const useWindowDimensions = (): WindowDimensions => {
  const hasWindow = typeof window !== "undefined";
  const [windowDimensions, setWindowDimensions] = useState(
    getWindowDimensions(hasWindow)
  );

  useEffect(() => {
    if (hasWindow) {
      function resize() {
        setWindowDimensions(getWindowDimensions(hasWindow));
      }

      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }
  }, [hasWindow]);

  return windowDimensions;
};

export default useWindowDimensions;
