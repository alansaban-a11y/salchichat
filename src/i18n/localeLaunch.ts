import type { Locale } from './types'
import type { LegalDoc } from './types'

type LaunchCopy = {
  meta: { description: string }
  welcome: {
    title: string
    subtitle: string
    cta: string
    share: string
    demoNote: string
    features: { icon: string; text: string }[]
  }
  footer: { tagline: string; share: string; privacy: string; terms: string }
  legal: { privacy: LegalDoc; terms: LegalDoc }
  toastShare: { copied: string; failed: string }
}

const PRIVACY_ES: LegalDoc = {
  title: 'Política de privacidad',
  updated: 'Última actualización: junio 2026',
  sections: [
    { heading: 'Datos que guardamos', body: 'SalchiChat guarda tu perfil, contactos, chats y shorts en el almacenamiento local de tu dispositivo. No enviamos datos a servidores externos en esta versión demo.' },
    { heading: 'Cámara y micrófono', body: 'Solo usamos cámara y micrófono cuando grabás un short. Los videos quedan en tu dispositivo hasta que los publiques localmente.' },
    { heading: 'Tus derechos', body: 'Podés borrar todos tus datos limpiando el almacenamiento del sitio en tu navegador o usando modo incógnito.' },
  ],
}

const TERMS_ES: LegalDoc = {
  title: 'Términos de uso',
  updated: 'Última actualización: junio 2026',
  sections: [
    { heading: 'Comunidad respetuosa', body: 'SalchiChat es un espacio para dueños de salchichas. Tratá a otros miembros con respeto y no publiques contenido ofensivo.' },
    { heading: 'Versión demo', body: 'Esta es una demostración funcional. Los perfiles y chats son datos de ejemplo mezclados con tu actividad local.' },
    { heading: 'Contenido', body: 'Los videos de stock provienen de Pexels con licencia libre. Tus grabaciones son tuyas y se almacenan localmente.' },
  ],
}

export const LAUNCH_COPY: Record<Locale, LaunchCopy> = {
  es: {
    meta: { description: 'Conectá con dueños de salchichas de todo el mundo. Descubrí playdates, compartí shorts, chateá y unite a la pandilla.' },
    welcome: {
      title: '¡Bienvenido a SalchiChat! 🌭',
      subtitle: 'La red social hecha para dueños de dachshunds. Encontrá playdates, compartí momentos y unite a la pandilla más salchichera del mundo.',
      cta: 'Empezar a explorar',
      share: 'Invitar amigos',
      demoNote: 'Versión demo · Tus datos se guardan en este dispositivo',
      features: [
        { icon: '🔍', text: 'Descubrí salchicheros cerca tuyo o en cualquier país' },
        { icon: '🎬', text: 'Mirá y grabá Salchi Shorts de tu perro' },
        { icon: '🐾', text: 'Chateá, calificá y armá tu pandilla' },
      ],
    },
    footer: { tagline: 'Hecho con 🌭 para la pandilla salchichera', share: 'Compartir', privacy: 'Privacidad', terms: 'Términos' },
    legal: { privacy: PRIVACY_ES, terms: TERMS_ES },
    toastShare: { copied: '¡Link copiado! Compartilo con otros salchicheros', failed: 'No se pudo compartir' },
  },
  en: {
    meta: { description: 'Connect with dachshund owners worldwide. Discover playdates, share shorts, chat and join the pack.' },
    welcome: {
      title: 'Welcome to SalchiChat! 🌭',
      subtitle: 'The social network built for dachshund owners. Find playdates, share moments and join the most sausage-loving pack on earth.',
      cta: 'Start exploring',
      share: 'Invite friends',
      demoNote: 'Demo version · Your data stays on this device',
      features: [
        { icon: '🔍', text: 'Discover dachshund owners near you or worldwide' },
        { icon: '🎬', text: 'Watch and record Salchi Shorts of your dog' },
        { icon: '🐾', text: 'Chat, rate and build your pack' },
      ],
    },
    footer: { tagline: 'Made with 🌭 for the dachshund pack', share: 'Share', privacy: 'Privacy', terms: 'Terms' },
    legal: {
      privacy: { title: 'Privacy Policy', updated: 'Last updated: June 2026', sections: [
        { heading: 'Data we store', body: 'SalchiChat stores your profile, contacts, chats and shorts in your device local storage. We do not send data to external servers in this demo.' },
        { heading: 'Camera & microphone', body: 'We only use camera and microphone when you record a short. Videos stay on your device until you publish locally.' },
        { heading: 'Your rights', body: 'You can delete all data by clearing site storage in your browser or using incognito mode.' },
      ]},
      terms: { title: 'Terms of Use', updated: 'Last updated: June 2026', sections: [
        { heading: 'Respectful community', body: 'SalchiChat is a space for dachshund owners. Treat other members with respect.' },
        { heading: 'Demo version', body: 'This is a functional demo. Profiles and chats mix sample data with your local activity.' },
        { heading: 'Content', body: 'Stock videos come from Pexels under free license. Your recordings belong to you and are stored locally.' },
      ]},
    },
    toastShare: { copied: 'Link copied! Share with other dachshund lovers', failed: 'Could not share' },
  },
  pt: {
    meta: { description: 'Conecte-se com donos de salsichas do mundo todo. Descubra playdates, compartilhe shorts e entre na matilha.' },
    welcome: {
      title: 'Bem-vindo ao SalchiChat! 🌭',
      subtitle: 'A rede social feita para donos de dachshunds. Encontre playdates, compartilhe momentos e entre na matilha.',
      cta: 'Começar a explorar',
      share: 'Convidar amigos',
      demoNote: 'Versão demo · Seus dados ficam neste dispositivo',
      features: [
        { icon: '🔍', text: 'Descubra donos de salsichas perto ou no mundo' },
        { icon: '🎬', text: 'Assista e grave Salchi Shorts do seu cão' },
        { icon: '🐾', text: 'Converse, avalie e monte sua matilha' },
      ],
    },
    footer: { tagline: 'Feito com 🌭 para a matilha salsicheira', share: 'Compartilhar', privacy: 'Privacidade', terms: 'Termos' },
    legal: {
      privacy: { title: 'Política de privacidade', updated: 'Última atualização: junho 2026', sections: PRIVACY_ES.sections },
      terms: { title: 'Termos de uso', updated: 'Última atualização: junho 2026', sections: TERMS_ES.sections },
    },
    toastShare: { copied: 'Link copiado!', failed: 'Não foi possível compartilhar' },
  },
  fr: {
    meta: { description: 'Connectez-vous avec des propriétaires de teckels du monde entier. Découvrez, discutez et rejoignez la meute.' },
    welcome: {
      title: 'Bienvenue sur SalchiChat ! 🌭',
      subtitle: 'Le réseau social pour les propriétaires de teckels. Trouvez des playdates et rejoignez la meute.',
      cta: 'Commencer à explorer',
      share: 'Inviter des amis',
      demoNote: 'Version démo · Vos données restent sur cet appareil',
      features: [
        { icon: '🔍', text: 'Découvrez des propriétaires de teckels partout' },
        { icon: '🎬', text: 'Regardez et filmez des Salchi Shorts' },
        { icon: '🐾', text: 'Discutez, notez et formez votre meute' },
      ],
    },
    footer: { tagline: 'Fait avec 🌭 pour la meute teckel', share: 'Partager', privacy: 'Confidentialité', terms: 'Conditions' },
    legal: {
      privacy: { title: 'Politique de confidentialité', updated: 'Mise à jour : juin 2026', sections: [
        { heading: 'Données stockées', body: 'SalchiChat stocke votre profil localement. Aucune donnée n\'est envoyée à des serveurs externes dans cette démo.' },
        { heading: 'Caméra', body: 'La caméra n\'est utilisée que pour enregistrer un short.' },
        { heading: 'Vos droits', body: 'Effacez vos données via le stockage du navigateur.' },
      ]},
      terms: { title: 'Conditions d\'utilisation', updated: 'Mise à jour : juin 2026', sections: [
        { heading: 'Communauté respectueuse', body: 'Traitez les autres membres avec respect.' },
        { heading: 'Version démo', body: 'Démo fonctionnelle avec données d\'exemple.' },
        { heading: 'Contenu', body: 'Vidéos stock Pexels. Vos enregistrements restent locaux.' },
      ]},
    },
    toastShare: { copied: 'Lien copié !', failed: 'Partage impossible' },
  },
  de: {
    meta: { description: 'Verbinde dich mit Dackelbesitzern weltweit. Entdecke Playdates, teile Shorts und tritt dem Rudel bei.' },
    welcome: {
      title: 'Willkommen bei SalchiChat! 🌭',
      subtitle: 'Das soziale Netzwerk für Dackelbesitzer. Finde Playdates und tritt dem Rudel bei.',
      cta: 'Jetzt entdecken',
      share: 'Freunde einladen',
      demoNote: 'Demo-Version · Daten bleiben auf diesem Gerät',
      features: [
        { icon: '🔍', text: 'Dackelbesitzer weltweit entdecken' },
        { icon: '🎬', text: 'Salchi Shorts ansehen und aufnehmen' },
        { icon: '🐾', text: 'Chatten, bewerten und Rudel aufbauen' },
      ],
    },
    footer: { tagline: 'Mit 🌭 für die Dackel-Community', share: 'Teilen', privacy: 'Datenschutz', terms: 'AGB' },
    legal: {
      privacy: { title: 'Datenschutz', updated: 'Aktualisiert: Juni 2026', sections: [
        { heading: 'Gespeicherte Daten', body: 'SalchiChat speichert dein Profil lokal. Keine Daten werden an externe Server gesendet.' },
        { heading: 'Kamera', body: 'Kamera wird nur zum Aufnehmen von Shorts genutzt.' },
        { heading: 'Deine Rechte', body: 'Lösche Daten über den Browser-Speicher.' },
      ]},
      terms: { title: 'Nutzungsbedingungen', updated: 'Aktualisiert: Juni 2026', sections: [
        { heading: 'Respektvolle Community', body: 'Behandle andere Mitglieder mit Respekt.' },
        { heading: 'Demo-Version', body: 'Funktionale Demo mit Beispieldaten.' },
        { heading: 'Inhalte', body: 'Stock-Videos von Pexels. Deine Aufnahmen bleiben lokal.' },
      ]},
    },
    toastShare: { copied: 'Link kopiert!', failed: 'Teilen fehlgeschlagen' },
  },
  ja: {
    meta: { description: '世界中のダックスフンド飼い主とつながろう。プレイデート、ショート、チャット、仲間作り。' },
    welcome: {
      title: 'SalchiChatへようこそ！🌭',
      subtitle: 'ダックスフンド飼い主のためのSNS。プレイデートを見つけて、仲間に加わろう。',
      cta: '探索を始める',
      share: '友達を招待',
      demoNote: 'デモ版 · データはこの端末に保存されます',
      features: [
        { icon: '🔍', text: '世界中の飼い主を発見' },
        { icon: '🎬', text: 'ショート動画を視聴・撮影' },
        { icon: '🐾', text: 'チャット、評価、仲間作り' },
      ],
    },
    footer: { tagline: 'ダックスコミュニティのために 🌭', share: '共有', privacy: 'プライバシー', terms: '利用規約' },
    legal: {
      privacy: { title: 'プライバシーポリシー', updated: '更新: 2026年6月', sections: [
        { heading: '保存データ', body: 'プロフィール等は端末のローカルストレージに保存されます。外部サーバーには送信しません。' },
        { heading: 'カメラ', body: 'ショート撮影時のみカメラを使用します。' },
        { heading: '権利', body: 'ブラウザのストレージを消去してデータを削除できます。' },
      ]},
      terms: { title: '利用規約', updated: '更新: 2026年6月', sections: [
        { heading: 'コミュニティ', body: '他のメンバーを尊重してください。' },
        { heading: 'デモ版', body: 'サンプルデータとローカル活動を組み合わせたデモです。' },
        { heading: 'コンテンツ', body: 'ストック動画はPexels由来。録画はローカルに保存されます。' },
      ]},
    },
    toastShare: { copied: 'リンクをコピーしました！', failed: '共有できませんでした' },
  },
}