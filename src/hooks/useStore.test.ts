import { describe, expect, it } from 'vitest'
import { CURRENT_USER_ID } from '../data/mockData'

// Pure logic mirrors useStore.startChat dedup behavior
function findExistingChat(
  chats: { id: string; participantIds: string[] }[],
  userId: string,
) {
  return chats.find(
    c => c.participantIds.includes(userId) && c.participantIds.includes(CURRENT_USER_ID),
  )
}

describe('startChat logic', () => {
  it('finds existing chat between me and partner', () => {
    const chats = [{ id: 'c1', participantIds: [CURRENT_USER_ID, 'u1'] }]
    expect(findExistingChat(chats, 'u1')?.id).toBe('c1')
  })

  it('returns undefined when no chat exists', () => {
    const chats = [{ id: 'c1', participantIds: [CURRENT_USER_ID, 'u2'] }]
    expect(findExistingChat(chats, 'u1')).toBeUndefined()
  })
})