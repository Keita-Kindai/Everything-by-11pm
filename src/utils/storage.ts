import type { AppData } from "../types";

const STORAGE_KEY = "everything-by-11:data";

export const emptyAppData: AppData = {
  version: 1,
  records: {},
};

export function loadAppData(): AppData {
  const rawValue = localStorage.getItem(STORAGE_KEY);

  if (!rawValue) {
    return emptyAppData;
  }

  try {
    const parsed = JSON.parse(rawValue) as AppData;

    if (parsed.version !== 1 || typeof parsed.records !== "object") {
      return emptyAppData;
    }

    return parsed;
  } catch {
    return emptyAppData;
  }
}

export function saveAppData(data: AppData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
