
export interface MachinePart {
  id: string;
  name: string;
  type: string;
  material: string;
  rawMaterials: string;
  units: string;
  lastUpdated: string;
  status: 'In Stock' | 'Low' | 'Out of Stock';
  description: string;
  machineContext: string; // Information about the part of the machine
}

export type ExtractionStatus = 'idle' | 'processing' | 'success' | 'error';
