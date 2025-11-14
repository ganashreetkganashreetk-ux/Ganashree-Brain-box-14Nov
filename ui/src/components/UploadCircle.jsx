import React, { useRef } from "react";

export default function UploadCircle({ files, setFiles }) {
  const inputRef = useRef();

  const baseCircle = {
    width: "130px",
    height: "130px",
    borderRadius: "50%",
    background: "rgba(116, 77, 194, 0.12)",
    border: "3px solid rgba(123,47,255,0.8)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto",
    cursor: "pointer",
    boxShadow: "0 0 25px rgba(123,47,255,0.5)",
    transition: "0.28s",
    fontSize: "13px",
    color: "#EBD9FF",
    textAlign: "center",
    backdropFilter: "blur(10px)",
    backgroundImage: "linear-gradient(135deg, #7B2FFF, #B383FF)",
    backgroundClip: "content-box",
  };

  const hoverCircle = {
    transform: "scale(1.08)",
    boxShadow: "0 0 50px rgba(123,47,255,0.9)",
    borderColor: "#B383FF",
  };

  const handleUpload = (fileList) => {
    const updated = [...files];
    [...fileList].forEach((file) => {
      updated.push({
        file,
        url: file.type.startsWith("image")
          ? URL.createObjectURL(file)
          : null,
      });
    });
    setFiles(updated);
  };

  return (
    <div
      style={baseCircle}
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleUpload(e.dataTransfer.files);
      }}
      onMouseEnter={(e) => Object.assign(e.currentTarget.style, hoverCircle)}
      onMouseLeave={(e) => Object.assign(e.currentTarget.style, baseCircle)}
    >
      Click or Drop Files
      <input
        type="file"
        multiple
        ref={inputRef}
        style={{ display: "none" }}
        onChange={(e) => handleUpload(e.target.files)}
      />
    </div>
  );
}
