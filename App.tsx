
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import InventoryDashboard from './components/InventoryDashboard';
import PartDetails from './components/PartDetails';
import { MachinePart, ExtractionStatus } from './types';
import { extractPartFromImage } from './services/geminiService';

const App: React.FC = () => {
  const [inventory, setInventory] = useState<MachinePart[]>([]);
  const [status, setStatus] = useState<ExtractionStatus>('idle');
  const [selectedPart, setSelectedPart] = useState<MachinePart | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Initialize with some dummy data for visual testing
  useEffect(() => {
    const initialData: MachinePart[] = [
      {
        id: 'titan-bearing-v4',
        name: 'Titan Bearing V4',
        type: 'Rotary',
        material: 'Stainless Steel 316',
        rawMaterials: 'Iron, Chromium, Nickel',
        units: 'mm',
        lastUpdated: new Date().toLocaleString(),
        status: 'In Stock',
        description: 'High-precision rotary bearing for industrial turbines.',
        machineContext: 'Located in the primary drive shaft assembly. Ensures smooth rotation and reduces friction under high torque loads.'
      }
    ];
    setInventory(initialData);
  }, []);

  const handleUpload = async (base64Image: string) => {
    setStatus('processing');
    setErrorMessage(null);
    try {
      const extractedData = await extractPartFromImage(base64Image);
      
      setInventory(prev => {
        const existingIndex = prev.findIndex(p => p.name === extractedData.name);
        if (existingIndex > -1) {
          // Update existing entry (Live live)
          const updated = [...prev];
          updated[existingIndex] = { ...updated[existingIndex], ...extractedData as MachinePart, lastUpdated: new Date().toLocaleString() };
          return updated;
        }
        // Add new entry
        return [{ ...extractedData as MachinePart }, ...prev];
      });
      
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage("Failed to read the tag. Please ensure the image is clear.");
    }
  };

  const handleExport = () => {
    const headers = ["Name", "Type", "Material", "Raw Materials", "Units", "Last Updated", "Status"];
    const rows = inventory.map(p => [p.name, p.type, p.material, p.rawMaterials, p.units, p.lastUpdated, p.status]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `inventory_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onExport={handleExport} />
      
      <main className="flex-grow">
        {/* Hero Section with bold yellow background */}
        <section className="bg-yellow-400 py-16 md:py-24 border-b border-black">
          <div className="container mx-auto px-4 md:px-8">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h1 className="nike-heading text-5xl md:text-8xl mb-6 text-black leading-none">
                Evolution of Efficiency.
              </h1>
              <p className="text-lg md:text-xl text-black max-w-2xl mx-auto uppercase tracking-widest font-black opacity-80">
                Automated Tag Extraction for Intelligent Inventory Management.
              </p>
            </div>
            
            <div className="max-w-xl mx-auto">
              <ImageUploader 
                onUpload={handleUpload} 
                status={status} 
                error={errorMessage}
              />
            </div>
          </div>
        </section>

        <section id="inventory" className="container mx-auto px-4 py-16 md:px-8">
          <div className="flex justify-between items-end mb-8">
            <h2 className="nike-heading text-4xl text-black">Live Inventory</h2>
            <p className="text-gray-500 font-black uppercase tracking-widest text-sm">Active Units: {inventory.length}</p>
          </div>
          
          <div className="border border-black rounded-lg overflow-hidden shadow-2xl">
            <InventoryDashboard 
              inventory={inventory} 
              onSelectPart={setSelectedPart} 
            />
          </div>
        </section>
      </main>

      {selectedPart && (
        <PartDetails 
          part={selectedPart} 
          onClose={() => setSelectedPart(null)} 
        />
      )}

      <footer className="bg-black text-white py-16">
        <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="nike-heading text-2xl mb-4 text-yellow-400">INDUSTRIAL.</h3>
            <p className="text-gray-400 font-medium">Transforming physical data into digital intelligence. High-vis accuracy for the modern factory floor.</p>
          </div>
          <div>
            <h4 className="font-black mb-6 uppercase text-sm tracking-widest text-yellow-400">Resources</h4>
            <ul className="text-gray-400 space-y-3 text-sm uppercase font-bold tracking-tight">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Security Standards</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Enterprise Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-6 uppercase text-sm tracking-widest text-yellow-400">Connect</h4>
            <ul className="text-gray-400 space-y-3 text-sm uppercase font-bold tracking-tight">
              <li><a href="#" className="hover:text-yellow-400 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-yellow-400 transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-8 mt-16 pt-8 border-t border-gray-800 flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-gray-500">
          <p>© 2024 INDUSTRIAL AI CORP. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
