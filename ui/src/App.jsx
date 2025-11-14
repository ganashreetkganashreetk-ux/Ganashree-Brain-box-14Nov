import React, { useState } from "react";
import GlassUploadCard from "./components/GlassUploadCard";

export default function App() {
  const [files, setFiles] = useState([]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #752dd4ff, #7d27daff, #7224d2ff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        color: "#EBD9FF",
      }}
    >
      <GlassUploadCard files={files} setFiles={setFiles} />
    </div>
  );
}
