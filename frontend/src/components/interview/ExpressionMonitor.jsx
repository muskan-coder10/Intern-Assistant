import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

const MODEL_URL = "https://justadudewhohacks.github.io/face-api.js/models";

function ExpressionMonitor({ onExpressionUpdate }) {
  const videoRef = useRef(null);
  const [status, setStatus] = useState("Loading AI model...");
  const [expression, setExpression] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let stream;
    let intervalId;

    const start = async () => {
      try {
        setStatus("Loading AI model...");
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);

        setStatus("Requesting camera access...");
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        setStatus("Analyzing...");

        intervalId = setInterval(async () => {
          if (!videoRef.current || videoRef.current.readyState !== 4) return;

          const result = await faceapi
            .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
            .withFaceExpressions();

          if (result) {
            const expressions = result.expressions;
            const top = Object.entries(expressions).sort((a, b) => b[1] - a[1])[0];
            const [label, score] = top;
            setExpression({ label, score: Math.round(score * 100) });
            if (onExpressionUpdate) onExpressionUpdate(label);
          }
        }, 1500);
      } catch  {
        setError("Camera access denied or not available. Expression tracking disabled.");
        setStatus("");
      }
    };

    start();

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (stream) stream.getTracks().forEach((track) => track.stop());
    };
  }, [onExpressionUpdate]);

  const expressionColors = {
    happy: "#22c55e",
    neutral: "#6366f1",
    surprised: "#f59e0b",
    sad: "#ef4444",
    angry: "#ef4444",
    fearful: "#ef4444",
    disgusted: "#ef4444",
  };

  const expressionLabels = {
    happy: "😊 Confident",
    neutral: "😐 Calm",
    surprised: "😮 Surprised",
    sad: "😟 Nervous",
    angry: "😠 Tense",
    fearful: "😨 Nervous",
    disgusted: "😖 Uncomfortable",
  };

  return (
    <div className="card" style={{ marginBottom: "16px" }}>
      <h3 style={{ fontSize: "14px", marginBottom: "10px", color: "#a1a1aa" }}>
        Live Confidence Monitor (AI)
      </h3>
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{ width: "120px", height: "90px", borderRadius: "8px", background: "#000", objectFit: "cover" }}
        />
        <div style={{ flex: 1 }}>
          {error && <p style={{ color: "#71717a", fontSize: "12px" }}>{error}</p>}
          {!error && status && <p style={{ color: "#a1a1aa", fontSize: "13px" }}>{status}</p>}
          {!error && expression && (
            <div>
              <p style={{ fontSize: "16px", color: expressionColors[expression.label] || "#fff" }}>
                {expressionLabels[expression.label] || expression.label}
              </p>
              <div style={{ background: "#262a3b", borderRadius: "6px", height: "6px", marginTop: "6px" }}>
                <div
                  style={{
                    width: `${expression.score}%`,
                    background: expressionColors[expression.label] || "#6366f1",
                    height: "100%",
                    borderRadius: "6px",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ExpressionMonitor;