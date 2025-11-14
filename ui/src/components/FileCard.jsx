import React from "react";

export default function FileCard({ fileObj, index, setFiles }) {
  const { file, url } = fileObj;

  const styles = {
    card: {
      display: "flex",
      alignItems: "center",
      background: "rgba(255,255,255,0.12)",
      padding: "12px",
      borderRadius: "12px",
      marginBottom: "12px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
      borderLeft: "4px solid",
      borderImage: "linear-gradient(180deg, #7B2FFF, #B383FF) 1",
    },
    thumbnail: {
      width: "45px",
      height: "45px",
      borderRadius: "8px",
      objectFit: "cover",
      background: "#2D183F",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "22px",
      color: "#B383FF",
    },
    info: {
      flex: 1,
      marginLeft: "12px",
    },
    filename: {
      fontSize: "14px",
      fontWeight: 600,
      background: "linear-gradient(90deg, #7B2FFF, #B383FF)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    size: {
      fontSize: "12px",
      color: "#B383FF",
    },
    remove: {
      cursor: "pointer",
      fontSize: "18px",
      color: "#FF5B95",
      fontWeight: "600",
    },
  };

  const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);

  return (
    <div style={styles.card}>
      {url ? (
        <img src={url} alt="preview" style={styles.thumbnail} />
      ) : (
        <div style={styles.thumbnail}>📄</div>
      )}

      <div style={styles.info}>
        <div style={styles.filename}>{file.name}</div>
        <div style={styles.size}>{fileSizeMB} MB</div>
      </div>

      <div
        style={styles.remove}
        onClick={() =>
          setFiles((prev) => prev.filter((_, i) => i !== index))
        }
      >
        ✕
      </div>
    </div>
  );
}
