import React, { useState, useEffect } from 'react';
import { editImageWithPrompt } from '../services/geminiService';

interface EditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialImage: string;
  category: string;
}

export const EditorModal: React.FC<EditorModalProps> = ({ isOpen, onClose, initialImage, category }) => {
  const [currentImage, setCurrentImage] = useState<string>(initialImage);
  const [prompt, setPrompt] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Reset state when modal opens with a new image
  useEffect(() => {
    if (isOpen) {
      setCurrentImage(initialImage);
      setPrompt('');
      setError(null);
      setIsProcessing(false);
    }
  }, [isOpen, initialImage]);

  const handleEdit = async () => {
    if (!prompt.trim()) return;

    setIsProcessing(true);
    setError(null);

    try {
      const result = await editImageWithPrompt(currentImage, prompt);
      setCurrentImage(result);
      setPrompt(''); // Clear prompt after success
    } catch (e) {
      setError("调整失败，请换个说法试试。");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row">
        
        {/* Image Preview Area */}
        <div className="md:w-1/2 bg-stone-100 flex items-center justify-center p-4 relative min-h-[400px]">
          {isProcessing && (
            <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center backdrop-blur-sm">
               <div className="text-center">
                 <div className="w-10 h-10 border-4 border-stone-300 border-t-stone-800 rounded-full animate-spin mx-auto mb-2"></div>
                 <p className="text-stone-800 font-medium">正在优化细节...</p>
               </div>
            </div>
          )}
          <img 
            src={currentImage} 
            alt="Editing" 
            className="max-w-full max-h-[70vh] object-contain shadow-lg rounded-md"
          />
        </div>

        {/* Controls Area */}
        <div className="md:w-1/2 p-8 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-serif font-bold text-stone-900">定制你的 Look</h2>
              <p className="text-stone-500 text-sm mt-1">正在调整：{category}</p>
            </div>
            <button onClick={onClose} className="text-stone-400 hover:text-stone-800">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto mb-6">
             <div className="bg-stone-50 p-4 rounded-lg border border-stone-200 text-sm text-stone-600 mb-4">
               <p className="font-semibold mb-2">💡 试试这样说：</p>
               <ul className="list-disc list-inside space-y-1.5 text-stone-500">
                 <li>"加一点复古胶片感滤镜"</li>
                 <li>"把背景换成大理石纹"</li>
                 <li>"把高跟鞋换成白色老爹鞋"</li>
                 <li>"加一个红色的中古腋下包"</li>
               </ul>
             </div>

             {error && (
               <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md mb-4 border border-red-100">
                 {error}
               </div>
             )}
          </div>

          <div className="mt-auto">
            <label htmlFor="prompt" className="block text-sm font-medium text-stone-700 mb-2">
              告诉 AI 怎么改
            </label>
            <div className="flex gap-2">
              <input
                id="prompt"
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !isProcessing && handleEdit()}
                placeholder="例如：换个更适合夏天的包包..."
                className="flex-1 p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-500 focus:border-stone-500 outline-none transition-all placeholder:text-stone-400"
                disabled={isProcessing}
              />
              <button
                onClick={handleEdit}
                disabled={!prompt.trim() || isProcessing}
                className="bg-stone-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              >
                确认修改
              </button>
            </div>
            
            <div className="mt-4 flex justify-end">
               <button 
                onClick={() => setCurrentImage(initialImage)}
                className="text-xs text-stone-500 hover:text-stone-800 underline"
               >
                 恢复原图
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};