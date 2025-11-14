import React from "react";
import FileCard from "./FileCard";

export default function FileList({ files, setFiles }) {
  return (
    <div style={{ marginTop: "25px" }}>
      {files.map((fileObj, index) => (
        <FileCard
          key={index}
          fileObj={fileObj}
          index={index}
          setFiles={setFiles}
        />
      ))}
    </div>
  );
}
