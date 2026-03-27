import { useEffect, useRef } from "react"

export default function Webcam({ onCapture }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      videoRef.current.srcObject = stream
    })
  }, [])

  const capture = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    ctx.drawImage(videoRef.current, 0, 0, 320, 240)
    const img = canvas.toDataURL("image/jpeg").split(",")[1]
    onCapture(img)
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <video ref={videoRef} autoPlay width="320" height="240" />
      <canvas ref={canvasRef} width="320" height="240" className="hidden" />
      <button onClick={capture} className="bg-green-600 px-4 py-2 rounded">
        Capture
      </button>
    </div>
  )
}
