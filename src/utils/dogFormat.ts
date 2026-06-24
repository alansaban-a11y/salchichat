import type { Translations } from '../i18n/types'

type DogLabels = Translations['dog']

export function formatDogSex(sex: string, labels: DogLabels): string {
  if (sex === 'macho' || sex === 'male') return labels.male
  if (sex === 'hembra' || sex === 'female') return labels.female
  return sex
}

export function formatDogSize(size: 'mini' | 'standard' | 'kaninchen', labels: DogLabels): string {
  const map = { mini: labels.sizeMini, standard: labels.sizeStandard, kaninchen: labels.sizeKaninchen }
  return map[size] ?? size
}