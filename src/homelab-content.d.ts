type LabService = { name: string; role: string; description: string }
export type LabStation = { index: string; name: string; label: string; kind: string; description: string; summary: string; items: LabService[] }
export const labStations: Record<string, LabStation>
export const labOverview: { name: string; kind: string; description: string }
export function renderLabEntries(selected?: string, page?: number, pageSize?: number): string
export function renderLabDirectory(): string
