import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [response, setResponse] = useState("");

  const API_URL = "https://zjgyolz4jhggn22vpzzd35gop40xooaq.lambda-url.eu-north-1.on.aws/"; // 🔴 paste your Lambda Function URL

  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first");
      return;
    }

    const reader = new FileReader();

    reader.onload = async () => {
      const base64 = reader.result.split(",")[1];

      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fileName: file.name,
            file: base64,
          }),
        });

        const data = await res.json();
        setResponse(JSON.stringify(data, null, 2));
      } catch (err) {
        setResponse("Error: " + err.message);
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>📂 Smart Backup System</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <br /><br />

      <button onClick={handleUpload}>Upload</button>

      <h3>Response:</h3>
      <pre>{response}</pre>
    </div>
  );
}

export default App;