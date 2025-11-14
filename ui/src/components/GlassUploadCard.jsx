import React from "react";
import UploadCircle from "./UploadCircle";
import FileList from "./FileList";

export default function GlassUploadCard({ files, setFiles }) {
  const styles = {
    card: {
      width: "480px",
      padding: "30px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(18px)",
      boxShadow: "0 20px 45px rgba(0,0,0,0.5)",
      border: "1px solid rgba(255,255,255,0.15)",
      textAlign: "center",
    },
    title: {
      fontSize: "26px",
      fontWeight: 600,
      marginTop: "20px",
      background: "linear-gradient(90deg, #7B2FFF, #B383FF)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    subtitle: {
      fontSize: "14px",
      color: "#B383FF",
      marginBottom: "20px",
    },
  };

  return (
    <div style={styles.card}>
      <UploadCircle files={files} setFiles={setFiles} />

      <div style={styles.title}>Upload Files</div>
      <div style={styles.subtitle}>Drag & drop or click the circle</div>

      <FileList files={files} setFiles={setFiles} />
    </div>
  );
}
