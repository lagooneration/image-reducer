import { useState, useRef } from 'react';
import { UploadCloud, Download, Image as ImageIcon, Maximize, Crop, Scissors, Loader2, CheckCircle } from 'lucide-react';
import { removeBackground } from '@imgly/background-removal';

export default function ImageTab() {
  const [files, setFiles] = useState([]);
  const [processedImage, setProcessedImage] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [downloadReady, setDownloadReady] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(Array.from(e.target.files));
      setProcessedImage(null);
      setDownloadReady(false);
    }
  };

  const loadFileAsImage = (file) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => resolve(img);
      img.onerror = reject;
    });
  };

  const processImage = async (action) => {
    if (files.length === 0) return;
    setProcessing(true);
    setDownloadReady(false);
    setStatusText(`Processing: ${action}...`);

    try {
      const file = files[0]; // For simplicity in this super app, process one at a time for complex actions
      const img = await loadFileAsImage(file);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      let resultBlob;

      if (action === 'Reduce Size') {
        let width = img.width;
        let height = img.height;
        const MAX = 1920;
        if (width > MAX || height > MAX) {
          const ratio = Math.min(MAX / width, MAX / height);
          width *= ratio;
          height *= ratio;
        }
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        resultBlob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.65));
      } 
      else if (action === 'Square Thumbnail') {
        const size = Math.min(img.width, img.height);
        const sx = (img.width - size) / 2;
        const sy = (img.height - size) / 2;
        canvas.width = 250;
        canvas.height = 250;
        ctx.drawImage(img, sx, sy, size, size, 0, 0, 250, 250);
        resultBlob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.85));
      }
      else if (action === 'Increase Resolution') {
        // Simple upscale using canvas interpolation
        canvas.width = img.width * 2;
        canvas.height = img.height * 2;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resultBlob = await new Promise(r => canvas.toBlob(r, 'image/png'));
      }
      else if (action === 'Remove Background') {
        setStatusText("Loading AI Model (this takes a moment)...");
        resultBlob = await removeBackground(file);
      }

      setProcessedImage(URL.createObjectURL(resultBlob));
      setDownloadReady(true);
    } catch (err) {
      console.error(err);
      alert("Error processing image.");
    } finally {
      setProcessing(false);
      setStatusText('');
    }
  };

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Image Processing Studio</h2>
      
      <div 
        className="upload-area" 
        onClick={() => fileInputRef.current?.click()}
      >
        <UploadCloud size={48} className="upload-icon" />
        <h3>{files.length > 0 ? `${files[0].name} Selected` : 'Click to Upload Image'}</h3>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          style={{ display: 'none' }} 
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
        <button className="btn primary-btn" disabled={!files.length || processing} onClick={() => processImage('Reduce Size')}>
          <ImageIcon size={18}/> Reduce Size
        </button>
        <button className="btn primary-btn" disabled={!files.length || processing} onClick={() => processImage('Square Thumbnail')}>
          <Crop size={18}/> Square Thumbnail
        </button>
        <button className="btn primary-btn" disabled={!files.length || processing} onClick={() => processImage('Increase Resolution')}>
          <Maximize size={18}/> Upscale (2x)
        </button>
        <button className="btn secondary-btn" disabled={!files.length || processing} onClick={() => processImage('Remove Background')}>
          <Scissors size={18}/> Remove Background
        </button>
      </div>

      {processing && (
        <div style={{ textAlign: 'center', margin: '2rem 0', color: 'var(--primary)' }}>
          <Loader2 size={32} className="animate-spin" style={{ margin: '0 auto 1rem' }} />
          <p>{statusText}</p>
        </div>
      )}

      {processedImage && (
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '16px', textAlign: 'center' }}>
          <h3 style={{ marginBottom: '1rem' }}>Result</h3>
          <img 
            src={processedImage} 
            alt="Processed" 
            style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '8px', marginBottom: '1.5rem' }} 
          />
          {downloadReady && (
            <a 
              href={processedImage} 
              download="processed_image.png" 
              style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center' }}
            >
              <button className="btn success-btn">
                <CheckCircle size={20} /> Download Ready!
              </button>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
