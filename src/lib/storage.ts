const KEY = 'cozyquest:state:v1';

export function loadState<T>(): T | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch (e: any) {
    return null;
  }
}

export function saveState<T>(state: T): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e: any) {
    // ignore quota issues
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(KEY);
  } catch (e: any) {
    // ignore
  }
}
