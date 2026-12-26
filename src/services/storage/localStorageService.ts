export class LocalStorageService {
  public static getItem<T>(key: string, defaultValue: T): T {
    try {
      const stored = localStorage.getItem(key);
      if (stored === null || stored === undefined) {
        return defaultValue;
      }
      return JSON.parse(stored) as T;
    } catch (err) {
      console.warn(`Error reading localStorage key "${key}":`, err);
      return defaultValue;
    }
  }

  public static setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`Error setting localStorage key "${key}":`, err);
    }
  }

  public static removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.warn(`Error removing localStorage key "${key}":`, err);
    }
  }

  public static clear(): void {
    try {
      localStorage.clear();
    } catch (err) {
      console.warn('Error clearing localStorage:', err);
    }
  }
}
