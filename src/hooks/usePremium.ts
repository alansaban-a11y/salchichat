import { useState, useCallback, useEffect } from 'react'

const PREMIUM_KEY = 'salchichat-premium'
export const PREMIUM_PRICE = 4.99

export interface PremiumState {
  isPremium: boolean
  subscribedAt: string | null
  plan: 'monthly' | null
}

function loadPremium(): PremiumState {
  try {
    const raw = localStorage.getItem(PREMIUM_KEY)
    if (!raw) return { isPremium: false, subscribedAt: null, plan: null }
    const parsed = JSON.parse(raw)
    return {
      isPremium: !!parsed.isPremium,
      subscribedAt: parsed.subscribedAt ?? null,
      plan: parsed.isPremium ? 'monthly' : null,
    }
  } catch {
    return { isPremium: false, subscribedAt: null, plan: null }
  }
}

function savePremium(state: PremiumState) {
  localStorage.setItem(PREMIUM_KEY, JSON.stringify(state))
}

export function usePremium() {
  const [state, setState] = useState<PremiumState>(loadPremium)

  useEffect(() => {
    savePremium(state)
  }, [state])

  const subscribe = useCallback(async (): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1800))
    setState({
      isPremium: true,
      subscribedAt: new Date().toISOString(),
      plan: 'monthly',
    })
    return true
  }, [])

  const cancel = useCallback(() => {
    setState({ isPremium: false, subscribedAt: null, plan: null })
  }, [])

  return {
    isPremium: state.isPremium,
    subscribedAt: state.subscribedAt,
    plan: state.plan,
    price: PREMIUM_PRICE,
    subscribe,
    cancel,
  }
}