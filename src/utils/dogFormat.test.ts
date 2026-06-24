import { describe, expect, it } from 'vitest'
import { formatDogSex, formatDogSize } from './dogFormat'

const labels = {
  size: 'Size', color: 'Color', age: 'Age', sex: 'Sex',
  vaccinated: 'Yes', pending: 'No', years: 'yrs',
  male: 'Male', female: 'Female',
  sizeMini: 'Mini', sizeStandard: 'Standard', sizeKaninchen: 'Kaninchen',
}

describe('dogFormat', () => {
  it('translates dog sex', () => {
    expect(formatDogSex('macho', labels)).toBe('Male')
    expect(formatDogSex('hembra', labels)).toBe('Female')
  })

  it('translates dog size', () => {
    expect(formatDogSize('mini', labels)).toBe('Mini')
    expect(formatDogSize('kaninchen', labels)).toBe('Kaninchen')
  })
})