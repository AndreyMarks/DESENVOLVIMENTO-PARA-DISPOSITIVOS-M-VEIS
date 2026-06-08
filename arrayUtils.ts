// Remove elementos duplicados de um array
export function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

// Interface base para objetos genéricos
interface GenericObject {
  [key: string]: unknown;
}

// Agrupa objetos por uma chave
export function groupBy<T extends GenericObject>(
  arr: T[],
  key: keyof T
): Record<string, T[]> {
  return arr.reduce<Record<string, T[]>>((acc, obj) => {
    const groupKey = String(obj[key]);

    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }

    acc[groupKey].push(obj);

    return acc;
  }, {});
}

// Soma valores numéricos de uma propriedade
export function sumBy<T extends GenericObject>(
  arr: T[],
  key: keyof T
): number {
  return arr.reduce((total, obj) => {
    const value = obj[key];

    if (typeof value === "number") {
      return total + value;
    }

    return total;
  }, 0);
}