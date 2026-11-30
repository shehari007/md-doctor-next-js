import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon — Safari ignores SVG favicons, so this one is a PNG. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b6b5d",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path d="M6.5 22.5V9.5h2.9l3.6 4.9 3.6-4.9h2.9v13h-2.9v-8.4l-3.6 4.8-3.6-4.8v8.4z" fill="#ffffff" />
          <path
            d="M24.2 9.8v9.4M21.2 16.4l3 3.1 3-3.1"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
