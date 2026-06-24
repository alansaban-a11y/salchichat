import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

const COPY: Record<string, { title: string; body: string; retry: string }> = {
  es: { title: '¡Ups! Algo salió mal', body: 'Recargá la página o probá de nuevo en un momento.', retry: 'Reintentar' },
  en: { title: 'Oops! Something went wrong', body: 'Reload the page or try again in a moment.', retry: 'Try again' },
  pt: { title: 'Ops! Algo deu errado', body: 'Recarregue a página ou tente novamente.', retry: 'Tentar de novo' },
  fr: { title: 'Oups ! Une erreur est survenue', body: 'Rechargez la page ou réessayez.', retry: 'Réessayer' },
  de: { title: 'Ups! Etwas ist schiefgelaufen', body: 'Lade die Seite neu oder versuche es erneut.', retry: 'Erneut versuchen' },
  ja: { title: 'エラーが発生しました', body: 'ページを再読み込みするか、しばらくしてからお試しください。', retry: '再試行' },
}

function getCopy() {
  const lang = document.documentElement.lang?.slice(0, 2) ?? 'en'
  return COPY[lang] ?? COPY.en
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[SalchiChat]', error, info.componentStack)
  }

  handleRetry = () => {
    this.setState({ hasError: false })
    window.location.reload()
  }

  render() {
    if (!this.state.hasError) return this.props.children

    const c = getCopy()
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-app text-center">
        <p className="text-5xl mb-4">🌭</p>
        <h1 className="text-xl font-extrabold text-ink mb-2">{c.title}</h1>
        <p className="text-sm text-muted max-w-sm mb-6">{c.body}</p>
        <button
          type="button"
          onClick={this.handleRetry}
          className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-bold hover:opacity-90 transition-opacity"
        >
          {c.retry}
        </button>
      </div>
    )
  }
}