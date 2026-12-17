import { ImageResponse } from "next/og";
export const alt = "Abdullah Al Rafi · Engineering notes";
export const size = { width: 1200, height: 630 };
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 90,
        background: "#091F1E",
        color: "#65E7BD",
        fontSize: 104,
      }}
    >
      Engineering notes
      <div style={{ color: "#F5F5E8", fontSize: 54, marginTop: 40 }}>Abdullah Al Rafi</div>
    </div>,
    size,
  );
}

export const dynamic = "force-static";
