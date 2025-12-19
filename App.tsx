import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { OutfitCard } from './components/OutfitCard';
import { EditorModal } from './components/EditorModal';
import { generateOutfit } from './services/geminiService';
import { OutfitGeneration, StyleCategory } from './types';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  
  // State for the 3 outfits
  const [casualOutfit, setCasualOutfit] = useState<OutfitGeneration>({
    category: StyleCategory.CASUAL, imageUrl: null, loading: false, error: null
  });
  const [businessOutfit, setBusinessOutfit] = useState<OutfitGeneration>({
    category: StyleCategory.BUSINESS, imageUrl: null, loading: false, error: null
  });
  const [nightOutOutfit, setNightOutOutfit] = useState<OutfitGeneration>({
    category: StyleCategory.NIGHT_OUT, imageUrl: null, loading: false, error: null
  });

  // Editor State
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingOutfit, setEditingOutfit] = useState<{ url: string; category: string } | null>(null);

  const handleImageSelected = useCallback(async (base64: string) => {
    setUploadedImage(base64);
    
    // Reset previous states
    setCasualOutfit(prev => ({ ...prev, loading: true, imageUrl: null, error: null }));
    setBusinessOutfit(prev => ({ ...prev, loading: true, imageUrl: null, error: null }));
    setNightOutOutfit(prev => ({ ...prev, loading: true, imageUrl: null, error: null }));

    // Trigger generations in parallel
    generateOutfit(base64, StyleCategory.CASUAL)
      .then(url => setCasualOutfit(prev => ({ ...prev, imageUrl: url, loading: false })))
      .catch(err => setCasualOutfit(prev => ({ ...prev, error: "生成失败，请重试", loading: false })));

    generateOutfit(base64, StyleCategory.BUSINESS)
      .then(url => setBusinessOutfit(prev => ({ ...prev, imageUrl: url, loading: false })))
      .catch(err => setBusinessOutfit(prev => ({ ...prev, error: "生成失败，请重试", loading: false })));

    generateOutfit(base64, StyleCategory.NIGHT_OUT)
      .then(url => setNightOutOutfit(prev => ({ ...prev, imageUrl: url, loading: false })))
      .catch(err => setNightOutOutfit(prev => ({ ...prev, error: "生成失败，请重试", loading: false })));

  }, []);

  const openEditor = (outfit: OutfitGeneration) => {
    if (outfit.imageUrl) {
      setEditingOutfit({ url: outfit.imageUrl, category: outfit.category });
      setIsEditorOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upload Area */}
        {!uploadedImage && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <h2 className="text-3xl font-serif text-stone-800 mb-4 text-center font-bold">拒绝「穿搭困难症」</h2>
            <p className="text-stone-500 mb-8 max-w-lg text-center leading-relaxed">
              上传那件你不知道怎么搭的单品。<br/>
              AI 穿搭主理人将为你生成三套不同场景的 OOTD 方案。
            </p>
            <UploadSection 
              onImageSelected={handleImageSelected} 
              isLoading={false} 
            />
          </div>
        )}

        {/* Dashboard Area */}
        {uploadedImage && (
          <div className="mt-10 animate-fade-in-up">
            
            {/* Context Header */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-8 border-b border-stone-200">
               <div className="flex items-center gap-6 mb-4 md:mb-0">
                 <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-stone-200 shadow-sm group">
                   <img src={uploadedImage} alt="Your Item" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-black/20 hidden group-hover:flex items-center justify-center">
                      <button 
                        onClick={() => setUploadedImage(null)}
                        className="text-xs text-white bg-black/50 px-2 py-1 rounded backdrop-blur-sm"
                      >
                        更换
                      </button>
                   </div>
                 </div>
                 <div>
                   <h2 className="text-2xl font-serif font-bold text-stone-900">专属搭配方案</h2>
                   <p className="text-stone-500 mt-1">根据你的单品生成的 3 种风格灵感。</p>
                 </div>
               </div>
               
               <button 
                 onClick={() => setUploadedImage(null)}
                 className="text-stone-500 hover:text-stone-900 font-medium text-sm flex items-center gap-1 transition-colors"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                 </svg>
                 重来
               </button>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <OutfitCard outfit={casualOutfit} onEdit={openEditor} />
              <OutfitCard outfit={businessOutfit} onEdit={openEditor} />
              <OutfitCard outfit={nightOutOutfit} onEdit={openEditor} />
            </div>

            {/* Hint */}
            <div className="mt-12 text-center">
               <p className="text-stone-400 text-sm italic">
                 💡 小贴士：把鼠标悬停在搭配图上点击「调整搭配」，可以用文字微调细节哦。
               </p>
            </div>

          </div>
        )}
      </main>

      {/* Editor Modal */}
      {isEditorOpen && editingOutfit && (
        <EditorModal 
          isOpen={isEditorOpen}
          onClose={() => setIsEditorOpen(false)}
          initialImage={editingOutfit.url}
          category={editingOutfit.category}
        />
      )}
    </div>
  );
};

export default App;