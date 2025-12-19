import React, { useRef } from 'react';

interface UploadSectionProps {
  onImageSelected: (base64: string) => void;
  isLoading: boolean;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onImageSelected, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      onImageSelected(base64String);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-12 text-center p-6">
      <div 
        className={`
          border-2 border-dashed border-stone-300 rounded-xl p-10 
          transition-all duration-300 ease-in-out bg-white
          ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:border-stone-500 hover:bg-stone-50 cursor-pointer'}
        `}
        onClick={() => !isLoading && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
          disabled={isLoading}
        />
        
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="p-4 bg-stone-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-stone-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-stone-900">上传单品图片</h3>
            <p className="text-sm text-stone-500 mt-1">点击选择相册里的衣服，AI 帮你搞定穿搭</p>
          </div>
        </div>
      </div>
    </div>
  );
};