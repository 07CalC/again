"use client";

import { useEffect, useRef, useState } from "react";
import { predict } from "@/lib/digit-grid/nn.mjs";
import model from "@/lib/digit-grid/weights.mjs";

export default function DigitGrid() {
  const pad = useRef(null);
  const clear = useRef(null);
  const [digit, setDigit] = useState(null);

  useEffect(() => {
    const canvas = pad.current;
    const view = canvas.getContext("2d");
    // Sample the ink separately so the grid lines never reach the network.
    const ink = document.createElement("canvas");
    ink.width = ink.height = 64;
    const brush = ink.getContext("2d", { willReadFrequently: true });
    brush.lineWidth = 9;
    brush.lineCap = "round";

    function render() {
      const rgba = brush.getImageData(0, 0, 64, 64).data;
      const pixels = Array(64).fill(0);
      for (let y = 0; y < 64; y++) {
        for (let x = 0; x < 64; x++) {
          pixels[(y >> 3) * 8 + (x >> 3)] += rgba[(y * 64 + x) * 4 + 3] / (255 * 64);
        }
      }
      pixels.forEach((value, i) => {
        const shade = Math.round(255 * (1 - value));
        const x = (i % 8) * 32;
        const y = Math.floor(i / 8) * 32;
        view.fillStyle = `rgb(${shade},${shade},${shade})`;
        view.fillRect(x, y, 32, 32);
        view.strokeStyle = "#aaa";
        view.strokeRect(x + 0.5, y + 0.5, 31, 31);
      });
      setDigit(pixels.some(v => v > 0) ? predict(model, pixels).digit : null);
    }

    function position(event) {
      const rect = canvas.getBoundingClientRect();
      return [(event.clientX - rect.left) * 64 / rect.width, (event.clientY - rect.top) * 64 / rect.height];
    }

    let pointer = null;
    let last;
    canvas.onpointerdown = event => {
      if (pointer !== null || event.button !== 0) return;
      pointer = event.pointerId;
      canvas.setPointerCapture(pointer);
      last = position(event);
      brush.beginPath();
      brush.arc(...last, brush.lineWidth / 2, 0, 2 * Math.PI);
      brush.fill();
      render();
    };
    canvas.onpointermove = event => {
      if (event.pointerId !== pointer) return;
      brush.beginPath();
      brush.moveTo(...last);
      last = position(event);
      brush.lineTo(...last);
      brush.stroke();
      render();
    };
    canvas.onlostpointercapture = event => {
      if (event.pointerId === pointer) pointer = null;
    };
    clear.current = () => {
      brush.clearRect(0, 0, 64, 64);
      render();
    };
    render();
    return () => {
      canvas.onpointerdown = canvas.onpointermove = canvas.onlostpointercapture = null;
      clear.current = null;
    };
  }, []);

  return (
    <figure className="my-8 flex flex-col items-center text-center">
      <figcaption>draw a digit. keep it in the middle and fill the height of the grid.</figcaption>
      <canvas ref={pad} width="256" height="256" aria-label="8 by 8 digit drawing pad"
        className="my-3 block h-auto max-w-full touch-none cursor-crosshair" />
      <div className="flex items-center gap-5 font-mono text-sm">
        <output aria-live="polite">{digit === null ? "no digit drawn" : `my guess: ${digit}`}</output>
        <button type="button" className="cursor-pointer underline" onClick={() => clear.current?.()}>clear</button>
      </div>
    </figure>
  );
}
