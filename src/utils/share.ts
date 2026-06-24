export async function shareSalchiChat(text: string, url?: string): Promise<boolean> {
  const shareUrl = url ?? window.location.href

  if (navigator.share) {
    try {
      await navigator.share({ title: 'SalchiChat', text, url: shareUrl })
      return true
    } catch (err) {
      if ((err as Error).name === 'AbortError') return false
    }
  }

  try {
    await navigator.clipboard.writeText(`${text}\n${shareUrl}`)
    return true
  } catch {
    return false
  }
}