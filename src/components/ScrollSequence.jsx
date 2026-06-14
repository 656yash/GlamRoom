import React, { useEffect, useRef, useState } from 'react';

const ScrollSequence = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const frameCount = 170;

  // Preload images
  useEffect(() => {
    const loadedImages = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Format number to be 3 digits, e.g., 001, 012, 170
      const indexStr = i.toString().padStart(3, '0');
      img.src = `/assets/images/ezgif-frame-${indexStr}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          // All images loaded
          console.log("All images loaded");
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Handle scroll and draw to canvas
  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    // Set canvas dimensions to window inner width and height
    const updateCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Draw first frame
      drawFrame(1);
    };

    const drawFrame = (frameIndex) => {
      // Ensure index is within bounds (0 to 169)
      const index = Math.max(0, Math.min(frameIndex - 1, frameCount - 1));
      const img = images[index];

      if (img && img.complete) {
        // Calculate dimensions to cover the canvas (like background-size: cover)
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
        }

        // Clear canvas and draw image
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    updateCanvasDimensions();
    window.addEventListener('resize', updateCanvasDimensions);

    const handleScroll = () => {
      const html = document.documentElement;
      const scrollFraction = html.scrollTop / (html.scrollHeight - window.innerHeight);
      const frameIndex = Math.min(
        frameCount - 1,
        Math.ceil(scrollFraction * frameCount)
      );
      
      requestAnimationFrame(() => drawFrame(frameIndex + 1));
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', updateCanvasDimensions);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [images]);

  return (
    <canvas
      ref={canvasRef}
      className="scroll-canvas"
    />
  );
};

export default ScrollSequence;
