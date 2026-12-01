export interface NormalizedAttribute {
  canonical: string;
  category?: string;
  standardValue?: number;
  unit?: string;
}

export function normalizeStorage(raw: string): string {
  if (!raw) return '';
  const clean = raw.trim().toUpperCase();
  if (clean.includes('TB')) {
    const num = parseFloat(clean);
    return `${num}TB`;
  }
  if (clean.includes('GB') || clean.includes('GIGABYTE')) {
    const num = parseFloat(clean);
    return `${num}GB`;
  }
  return raw;
}

export function normalizeRAM(raw: string): string {
  if (!raw) return '';
  const clean = raw.trim().toUpperCase();
  if (clean.includes('GB')) {
    const num = parseFloat(clean);
    return `${num}GB RAM`;
  }
  return raw;
}

export function normalizeColor(raw: string): string {
  if (!raw) return 'Standard';
  const lower = raw.toLowerCase().trim();
  if (lower.includes('black') || lower.includes('midnight') || lower.includes('obsidian') || lower.includes('space gray')) {
    return 'Black';
  }
  if (lower.includes('white') || lower.includes('starlight') || lower.includes('silver') || lower.includes('titanium')) {
    return 'Silver / White';
  }
  if (lower.includes('blue') || lower.includes('sierra') || lower.includes('navy')) {
    return 'Blue';
  }
  if (lower.includes('gold') || lower.includes('desert') || lower.includes('beige')) {
    return 'Gold / Beige';
  }
  return raw;
}

export function normalizeBrand(brand: string): string {
  if (!brand) return 'Generic';
  const clean = brand.trim().toLowerCase();
  if (clean.includes('apple')) return 'Apple';
  if (clean.includes('samsung')) return 'Samsung';
  if (clean.includes('sony')) return 'Sony';
  if (clean.includes('asus')) return 'ASUS';
  if (clean.includes('dell')) return 'Dell';
  if (clean.includes('hp') || clean.includes('hewlett')) return 'HP';
  if (clean.includes('lenovo')) return 'Lenovo';
  if (clean.includes('lg')) return 'LG';
  if (clean.includes('oneplus')) return 'OnePlus';
  if (clean.includes('realme')) return 'realme';
  if (clean.includes('xiaomi') || clean.includes('mi') || clean.includes('redmi')) return 'Xiaomi';
  return brand.charAt(0).toUpperCase() + brand.slice(1);
}

export function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
