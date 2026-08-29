import { useState, useRef } from "react";

function AnswerInput({ onSubmit, disabled }) {
  const [answer, setAnswer] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [micError, setMicError] = useState("");
  const recognitionRef = useRef(null);

  const isSpeechSupported = "webkitSpeechRecognition" in window || "SpeechRecognition" in window;

  const startRecording = () => {
    setMicError("");
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMicError("Voice input is not supported in this browser. Try Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    let finalTranscript = "";

    recognition.onresult = (event) => {
      let interimTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }
      setAnswer(finalTranscript + interimTranscript);
    };

    recognition.onerror = (event) => {
      setMicError(`Mic error: ${event.error}`);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsRecording(true);
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleSubmit = () => {
    if (!answer.trim()) return;
    if (isRecording) stopRecording();
    onSubmit(answer);
    setAnswer("");
  };

  return (
    <div className="card" style={{ marginTop: "16px" }}>
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer, or click the mic to speak..."
        rows={5}
        style={{
          width: "100%",
          background: "#0f1117",
          border: isRecording ? "1px solid #ef4444" : "1px solid #262a3b",
          borderRadius: "8px",
          padding: "10px",
          color: "#fff",
          fontFamily: "inherit",
          resize: "none",
        }}
      />

      {micError && <p style={{ color: "#ef4444", fontSize: "12px", marginTop: "6px" }}>{micError}</p>}

      <div style={{ display: "flex", gap: "10px", marginTop: "10px", alignItems: "center" }}>
        <button
          onClick={handleSubmit}
          disabled={disabled}
          style={{
            background: "#6366f1",
            color: "#fff",
            border: "none",
            padding: "8px 18px",
            borderRadius: "8px",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.7 : 1,
          }}
        >
          {disabled ? "Checking..." : "Submit Answer"}
        </button>

        {isSpeechSupported && (
          <button
            onClick={isRecording ? stopRecording : startRecording}
            disabled={disabled}
            style={{
              background: isRecording ? "#ef4444" : "#262a3b",
              color: "#fff",
              border: "none",
              padding: "8px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            {isRecording ? "⏹ Stop" : "🎤 Speak"}
          </button>
        )}

        {isRecording && (
          <span style={{ color: "#ef4444", fontSize: "13px", display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ width: "8px", height: "8px", background: "#ef4444", borderRadius: "50%", display: "inline-block" }} />
            Listening...
          </span>
        )}
      </div>
    </div>
  );
}

export default AnswerInput;