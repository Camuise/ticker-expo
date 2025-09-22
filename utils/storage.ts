// Simple storage utility - can be replaced with AsyncStorage later
let memoryStorage: { [key: string]: string } = {};

export const SimpleStorage = {
  async getItem(key: string): Promise<string | null> {
    return memoryStorage[key] || null;
  },

  async setItem(key: string, value: string): Promise<void> {
    memoryStorage[key] = value;
  },

  async removeItem(key: string): Promise<void> {
    delete memoryStorage[key];
  },

  async clear(): Promise<void> {
    memoryStorage = {};
  },
};
