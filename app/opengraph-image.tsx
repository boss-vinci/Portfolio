import { ImageResponse } from "next/og";
export default function OG() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        width: "100%",
        height: "100%",
        background: "linear-gradient(125deg,#08090D 40%,#4943c8)",
        color: "white",
        fontSize: 110,
      }}
    >
      Vincent Michael
      <span style={{ fontSize: 42, color: "#cfceff" }}>
        Web & App Developer • Digital Experience Creator
      </span>
    </div>,
  );
}
