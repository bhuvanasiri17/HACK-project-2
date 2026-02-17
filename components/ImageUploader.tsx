
import React, { useRef } from 'react';
import { ExtractionStatus } from '../types';

interface ImageUploaderProps {
  onUpload: (base64: string) => void;
  status: ExtractionStatus;
  error: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload, status, error }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        onUpload(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div 
        onClick={handleClick}
        className={`
          group relative border-4 border-black rounded-[2rem] p-10 text-center cursor-pointer transition-all bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
          ${status === 'processing' ? 'opacity-80 cursor-wait' : 'hover:translate-x-1 hover:translate-y-1 hover:shadow-none'}
          ${status === 'error' ? 'border-red-600 bg-red-50' : ''}
        `}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*"
        />
        
        <div className="flex flex-col items-center">
          {status === 'idle' && (
            <>
              <div className="w-16 h-16 bg-black text-yellow-400 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <p className="text-xl font-black uppercase tracking-tighter">Scan New Tag</p>
              <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest font-bold">Drop image or click to browse</p>
            </>
          )}

          {status === 'processing' && (
            <>
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-black border-t-yellow-400 mb-6"></div>
              <p className="text-xl font-black uppercase tracking-tighter">Processing Data</p>
              <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest font-bold">Neural networks analyzing optics</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="w-16 h-16 bg-black text-yellow-400 rounded-full flex items-center justify-center mb-6 scale-110">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-xl font-black uppercase tracking-tighter text-black">Tag Captured</p>
              <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest font-bold">System inventory synchronized</p>
            </>
          )}

          {status === 'error' && (
             <>
             <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mb-6">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
               </svg>
             </div>
             <p className="text-xl font-black uppercase tracking-tighter text-red-600">Scan Failed</p>
             <p className="text-xs text-red-400 mt-2 uppercase font-black">{error || "Connection error"}</p>
           </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
