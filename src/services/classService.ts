import type { FitnessClass } from '../types/Class'

export async function getClasses(): Promise<FitnessClass[]> {
  const response = await fetch(
    `${import.meta.env.BASE_URL}data/classes.json`
  )

  if (!response.ok) {
    throw new Error('Failed to load fitness classes')
  }

  return response.json() as Promise<FitnessClass[]>
}