import React, { useRef, useState, useEffect } from "react";
import * as faceapi from "face-api.js";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../firebase";
import { ref, set } from "firebase/database";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const videoRef = useRef();
  const [status, setStatus] = useState("Idle");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const descriptors = [];

  useEffect(() => {
    const load = async () => {
      setStatus("Loading face models...");
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      await faceapi.nets.faceLandmark68TinyNet.loadFromUri("/models");
      await faceapi.nets.faceRecognitionNet.loadFromUri("/models");
      setStatus("Models loaded");
    };
    load();
  }, []);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
    await videoRef.current.play();
  };

  const registerUser = async () => {
    try {
      setStatus("Creating user...");
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCred.user, { displayName: name });

      const uid = userCred.user.uid;
      setStatus("Capturing face samples...");

      for (let i = 0; i < 6; i++) {
        await new Promise(r => setTimeout(r, 700));
        const det = await faceapi
          .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
          .withFaceLandmarks()
          .withFaceDescriptor();

        if (det?.descriptor) {
          descriptors.push(det.descriptor);
          setStatus(`Captured ${i + 1}/6`);
        } else {
          setStatus("Face not detected — adjust your position");
          i--;
        }
      }

      const avg = average(descriptors);

      await set(ref(db, "users/" + uid), {
        name,
        email,
        descriptor: avg,
        createdAt: Date.now()
      });

      setStatus("Enrollment completed!");
      navigate("/");
    } catch (err) {
      setStatus("Error: " + err.message);
    }
  };

  const average = arr => {
    const len = arr[0].length;
    const a = new Float32Array(len).fill(0);
    arr.forEach(d => { for (let i = 0; i < len; i++) a[i] += d[i]; });
    for (let i = 0; i < len; i++) a[i] /= arr.length;
    return Array.from(a);
  };

  return (
    <div style={styles.container}>
      <h2>Register</h2>

      <input style={styles.input} placeholder="Full name" onChange={e => setName(e.target.value)} />
      <input style={styles.input} placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input style={styles.input} type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

      <button style={styles.button} onClick={startCamera}>Start Camera</button>
      <button style={styles.button} onClick={registerUser}>Register & Capture Face</button>

      <p>{status}</p>

      <video ref={videoRef} width="400" height="300" style={styles.video} playsInline muted />
    </div>
  );
}

const styles = {
  container: {
    width: 400,
    margin: "40px auto",
    padding: 20,
    textAlign: "center",
    borderRadius: 10,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: 12,
    margin: "8px 0",
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 16
  },
  video: {
    marginTop: 20,
    borderRadius: 8,
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    background: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer"
  }
};
