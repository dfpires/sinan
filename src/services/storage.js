const STORAGE_KEY = 'sinan_records';

export const storageService = {
  getAll: () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getById: (id) => {
    const records = storageService.getAll();
    return records.find(r => r.id === id);
  },

  create: (record) => {
    const records = storageService.getAll();
    const newRecord = { 
      ...record, 
      id: crypto.randomUUID(), 
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    records.push(newRecord);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return newRecord;
  },

  update: (id, updates) => {
    const records = storageService.getAll();
    const index = records.findIndex(r => r.id === id);
    if (index === -1) return null;
    
    const updatedRecord = { 
      ...records[index], 
      ...updates, 
      updatedAt: new Date().toISOString() 
    };
    records[index] = updatedRecord;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return updatedRecord;
  },

  delete: (id) => {
    const records = storageService.getAll();
    const filtered = records.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  }
};
