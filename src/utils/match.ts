import type { User } from '../types'

export function calcMatchScore(myProfile: User, user: User): number {
  let score = 58
  const sharedInterests = user.interests.filter(i => myProfile.interests.includes(i))
  score += sharedInterests.length * 11
  const sharedLangs = user.languages.filter(l => myProfile.languages.includes(l))
  score += sharedLangs.length * 4
  if (user.country === myProfile.country) score += 6
  if (user.online) score += 7

  if (myProfile.dog && user.dog) {
    if (user.dog.size === myProfile.dog.size) score += 8
    if (user.dog.color === myProfile.dog.color) score += 6
    const ageDiff = Math.abs(user.dog.age - myProfile.dog.age)
    if (ageDiff <= 2) score += 5
    if (user.dog.sex !== myProfile.dog.sex) score += 3
  }

  const hash = user.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  score += hash % 12
  return Math.min(99, Math.max(72, score))
}