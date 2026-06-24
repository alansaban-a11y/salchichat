import type { Locale } from './types'

type Core = {
  nav: { chats: string; discover: string; contacts: string; ranking: string; profile: string; shop: string; map: string }
  search: { chats: string; discover: string; contacts: string; ranking: string; profile: string; shop: string; map: string; default: string }
  empty: { chatsTitle: string; chatsSubtitle: string; contactsTitle: string; contactsSubtitle: string; rankingTitle: string; rankingSubtitle: string; profileTitle: string; profileSubtitle: string; goDiscover: string }
  discover: { hero: string; heroSub: string; filters: string; searchPlaceholder: string; searchBtn: string; noUsers: string; noUsersSub: string; sortBy: string; noShorts: string; worldQueryDefault: string; clearFilters: string; filtersCleared: string; filtersActive: string }
  sort: { rating: string; active: string; interests: string }
  actions: { bark: string; inGang: string; chat: string; viewShorts: string; back: string; close: string; like: string; viewProfile: string; goDiscover: string; recordShort: string; searchCountries: string; allCountries: string; allLanguages: string; country: string; language: string }
  toast: { contactAdded: string; ratingSent: string; chatStarted: string; profileSaved: string; shortPublished: string; likeSent: string; contactRemoved: string; localeChanged: string; countryFilter: string; countryCleared: string }
  status: { online: string; offline: string; activeNow: string }
  logo: { tagline: string }
  gang: { empty: string; emptySub: string; count: string; noResults: string }
  chats: { empty: string; emptySub: string; noResults: string; noMessages: string; writeMessage: string; send: string }
  cards: { compat: string; verified: string; reviews: string; noReviews: string; vaccinated: string; notVaccinated: string }
  profile: { edit: string; save: string; myDog: string; ownerBio: string; interests: string; spokenLanguages: string; gang: string; rating: string; interestsCount: string; yourCountry: string; city: string; gallery: string; noResults: string }
  dog: { size: string; color: string; age: string; sex: string; vaccinated: string; pending: string; years: string; male: string; female: string; sizeMini: string; sizeStandard: string; sizeKaninchen: string }
  ranking: { yourRank: string; reviews: string; topVerified: string; noResults: string }
  shorts: { videos: string; views: string }
  userProfile: { title: string; ownerBio: string; interests: string; languages: string; rateTitle: string; commentPlaceholder: string; submitRating: string; updateRating: string; communityReviews: string; reviewsShort: string; removeFromGang: string }
  fab: {
    record: string; publish: string; retry: string; tapRecord: string; tapStop: string
    startingCamera: string; publishTitle: string; you: string
    errors: { browserUnsupported: string; recordingUnavailable: string; cameraPermission: string; cameraNotReady: string; recordingFailed: string; recordingError: string; emptyRecording: string }
  }
  countrySelector: { countriesAvailable: string; noCountriesFound: string }
}

export const LOCALE_CORE: Record<Locale, Core> = {
  es: {
    nav: { chats: 'Ladridos', discover: 'Descubrir', contacts: 'Pandilla', ranking: 'Top Salchis', profile: 'Mi Perro', shop: 'Tienda', map: 'Mapa' },
    search: { chats: 'Buscar ladridos…', discover: 'Buscar salchicheros…', contacts: 'Buscar en la pandilla…', ranking: 'Buscar top salchis…', profile: 'Buscar en mi perfil…', shop: 'Buscar productos…', map: 'Buscar en el mapa…', default: 'Buscar…' },
    empty: { chatsTitle: 'Chat Salchichero', chatsSubtitle: 'Seleccioná un ladrido para chatear con otros dueños.', contactsTitle: 'Pandilla de salchichas', contactsSubtitle: 'Seleccioná un amigo para ver su perfil y el de su perro.', rankingTitle: 'Top Salchis', rankingSubtitle: 'Los dueños mejor valorados por la comunidad.', profileTitle: 'Mi Perro & Yo', profileSubtitle: 'Editá tu perfil y la ficha de tu salchicha.', goDiscover: 'Ir a Descubrir' },
    discover: { hero: 'La comunidad #1 de dueños de salchichas', heroSub: 'Mini · Standard · Kaninchen · Todos los colores 🐾', filters: 'Filtros salchicheros', searchPlaceholder: 'Busco dueños de salchichas en…', searchBtn: 'Buscar salchicheros', noUsers: 'No encontramos salchicheros', noUsersSub: 'Probá otro filtro o búsqueda', sortBy: 'Ordenar por:', noShorts: 'Este salchichero aún no tiene shorts', worldQueryDefault: 'Busco dueños de salchichas en Buenos Aires para playdates', clearFilters: 'Limpiar filtros', filtersCleared: 'Filtros reiniciados', filtersActive: 'Filtros activos' },
    sort: { rating: 'Mejor valorados', active: 'Más activos', interests: 'Más compatibles' },
    actions: { bark: 'Ladrar', inGang: 'En la pandilla', chat: 'Chatear', viewShorts: 'Ver Shorts', back: 'Volver', close: 'Cerrar', like: 'Ladrar ❤️', viewProfile: 'Ver perfil de', goDiscover: 'Ir a Descubrir', recordShort: 'Grabar video de mi salchicha', searchCountries: 'Buscar país…', allCountries: 'Todos los países', allLanguages: 'Idioma', country: 'País', language: 'Idioma' },
    toast: { contactAdded: 'se unió a tu pandilla', ratingSent: 'Calificación enviada', chatStarted: 'Ladrido con', profileSaved: 'Perfil actualizado', shortPublished: 'Salchi Short publicado', likeSent: '¡Le diste un ladrido de amor!', contactRemoved: 'Sacado de la pandilla', localeChanged: 'Idioma cambiado a', countryFilter: 'Filtrando por', countryCleared: 'Mostrando todos los países' },
    status: { online: 'En línea', offline: 'Desconectado', activeNow: 'Activo ahora' },
    logo: { tagline: 'La comunidad #1 de salchichas 🐾' },
    gang: { empty: 'Tu pandilla está vacía', emptySub: 'Andá a Descubrir y ladrá a otros dueños', count: 'en la pandilla', noResults: 'Sin resultados' },
    chats: { empty: 'Sin ladridos aún', emptySub: 'Descubrí salchicheros y empezá a chatear', noResults: 'Sin resultados', noMessages: 'Sin mensajes', writeMessage: 'Escribe un mensaje…', send: 'Enviar mensaje' },
    cards: { compat: 'compat. salchi', verified: 'Salchi verificado', reviews: 'reseñas', noReviews: 'Sin reseñas', vaccinated: '✅ Vacunas', notVaccinated: '⚠️ Sin vacunas' },
    profile: { edit: 'Editar perfil', save: 'Guardar cambios', myDog: 'Mi salchicha', ownerBio: 'Biografía del dueño', interests: 'Intereses salchicheros', spokenLanguages: 'Idiomas que hablás', gang: 'Pandilla', rating: 'Rating', interestsCount: 'Intereses', yourCountry: 'Tu país', city: 'Ciudad', gallery: 'Galería de', noResults: 'Sin resultados en tu perfil' },
    dog: { size: 'Tamaño', color: 'Color', age: 'Edad', sex: 'Sexo', vaccinated: '✅ Vacunado', pending: '⚠️ Pendiente', years: 'años', male: 'Macho', female: 'Hembra', sizeMini: 'Mini', sizeStandard: 'Standard', sizeKaninchen: 'Kaninchen' },
    ranking: { yourRank: 'Tu ranking salchichero', reviews: 'reseñas', topVerified: 'Top Salchis verificados', noResults: 'Sin resultados' },
    shorts: { videos: 'videos', views: 'views' },
    userProfile: { title: 'Perfil', ownerBio: 'Biografía del dueño', interests: 'Intereses', languages: 'Idiomas', rateTitle: 'Calificar (1-5)', commentPlaceholder: 'Comentario…', submitRating: 'Enviar calificación', updateRating: 'Actualizar calificación', communityReviews: 'Reseñas de la comunidad', reviewsShort: 'Reseñas', removeFromGang: 'Sacar de la pandilla' },
    fab: {
      record: 'Grabar', publish: 'Publicar', retry: 'Repetir', tapRecord: 'Tocá para grabar', tapStop: 'Tocá para terminar',
      startingCamera: 'Activando cámara…', publishTitle: 'Mi salchi en acción', you: 'Tú',
      errors: {
        browserUnsupported: 'Tu navegador no permite grabar. Probá con Chrome o Firefox.',
        recordingUnavailable: 'Grabación no disponible en este navegador.',
        cameraPermission: 'Necesitamos acceso a la cámara y micrófono.',
        cameraNotReady: 'Cámara no lista. Esperá un momento.',
        recordingFailed: 'No se pudo iniciar la grabación.',
        recordingError: 'Error durante la grabación.',
        emptyRecording: 'Grabación vacía. Intentá de nuevo.',
      },
    },
    countrySelector: { countriesAvailable: 'países disponibles', noCountriesFound: 'No se encontraron países' },
  },
  en: {
    nav: { chats: 'Barks', discover: 'Discover', contacts: 'Pack', ranking: 'Top Dachs', profile: 'My Dog', shop: 'Shop', map: 'Map' },
    search: { chats: 'Search barks…', discover: 'Search dachshund owners…', contacts: 'Search pack…', ranking: 'Search top dachshunds…', profile: 'Search profile…', shop: 'Search products…', map: 'Search map…', default: 'Search…' },
    empty: { chatsTitle: 'Dachshund Chat', chatsSubtitle: 'Select a chat to talk with other owners.', contactsTitle: 'Dachshund Pack', contactsSubtitle: 'Select a friend to see their profile and dog.', rankingTitle: 'Top Dachshunds', rankingSubtitle: 'Highest rated owners in the community.', profileTitle: 'My Dog & Me', profileSubtitle: 'Edit your profile and your dachshund info.', goDiscover: 'Go to Discover' },
    discover: { hero: 'The #1 dachshund owners community', heroSub: 'Mini · Standard · Kaninchen · All colors 🐾', filters: 'Dachshund filters', searchPlaceholder: 'Looking for dachshund owners in…', searchBtn: 'Search owners', noUsers: 'No dachshund owners found', noUsersSub: 'Try another filter or search', sortBy: 'Sort by:', noShorts: 'This owner has no shorts yet', worldQueryDefault: 'Looking for dachshund owners in Buenos Aires for playdates', clearFilters: 'Clear filters', filtersCleared: 'Filters cleared', filtersActive: 'Filters active' },
    sort: { rating: 'Top rated', active: 'Most active', interests: 'Most compatible' },
    actions: { bark: 'Bark', inGang: 'In pack', chat: 'Chat', viewShorts: 'View Shorts', back: 'Back', close: 'Close', like: 'Bark ❤️', viewProfile: 'View profile of', goDiscover: 'Go to Discover', recordShort: 'Record my dachshund video', searchCountries: 'Search country…', allCountries: 'All countries', allLanguages: 'Language', country: 'Country', language: 'Language' },
    toast: { contactAdded: 'joined your pack', ratingSent: 'Rating sent', chatStarted: 'Bark with', profileSaved: 'Profile updated', shortPublished: 'Salchi Short published', likeSent: 'You gave a love bark!', contactRemoved: 'Removed from pack', localeChanged: 'Language changed to', countryFilter: 'Filtering by', countryCleared: 'Showing all countries' },
    status: { online: 'Online', offline: 'Offline', activeNow: 'Active now' },
    logo: { tagline: 'The #1 dachshund community 🐾' },
    gang: { empty: 'Your pack is empty', emptySub: 'Go to Discover and bark at other owners', count: 'in pack', noResults: 'No results' },
    chats: { empty: 'No barks yet', emptySub: 'Discover owners and start chatting', noResults: 'No results', noMessages: 'No messages', writeMessage: 'Write a message…', send: 'Send message' },
    cards: { compat: 'dachs match', verified: 'Verified dachs', reviews: 'reviews', noReviews: 'No reviews', vaccinated: '✅ Vaccinated', notVaccinated: '⚠️ Not vaccinated' },
    profile: { edit: 'Edit profile', save: 'Save changes', myDog: 'My dachshund', ownerBio: 'Owner bio', interests: 'Dachshund interests', spokenLanguages: 'Languages you speak', gang: 'Pack', rating: 'Rating', interestsCount: 'Interests', yourCountry: 'Your country', city: 'City', gallery: 'Gallery of', noResults: 'No matches in your profile' },
    dog: { size: 'Size', color: 'Color', age: 'Age', sex: 'Sex', vaccinated: '✅ Vaccinated', pending: '⚠️ Pending', years: 'yrs', male: 'Male', female: 'Female', sizeMini: 'Mini', sizeStandard: 'Standard', sizeKaninchen: 'Kaninchen' },
    ranking: { yourRank: 'Your dachshund ranking', reviews: 'reviews', topVerified: 'Top verified dachshunds', noResults: 'No results' },
    shorts: { videos: 'videos', views: 'views' },
    userProfile: { title: 'Profile', ownerBio: 'Owner bio', interests: 'Interests', languages: 'Languages', rateTitle: 'Rate (1-5)', commentPlaceholder: 'Comment…', submitRating: 'Submit rating', updateRating: 'Update rating', communityReviews: 'Community reviews', reviewsShort: 'Reviews', removeFromGang: 'Remove from pack' },
    fab: {
      record: 'Record', publish: 'Publish', retry: 'Retry', tapRecord: 'Tap to record', tapStop: 'Tap to stop',
      startingCamera: 'Starting camera…', publishTitle: 'My dachs in action', you: 'You',
      errors: {
        browserUnsupported: 'Your browser cannot record. Try Chrome or Firefox.',
        recordingUnavailable: 'Recording is not available in this browser.',
        cameraPermission: 'We need camera and microphone access.',
        cameraNotReady: 'Camera not ready. Wait a moment.',
        recordingFailed: 'Could not start recording.',
        recordingError: 'Error while recording.',
        emptyRecording: 'Empty recording. Try again.',
      },
    },
    countrySelector: { countriesAvailable: 'countries available', noCountriesFound: 'No countries found' },
  },
  pt: {
    nav: { chats: 'Latidos', discover: 'Descobrir', contacts: 'Matilha', ranking: 'Top Salchis', profile: 'Meu Cão', shop: 'Loja', map: 'Mapa' },
    search: { chats: 'Buscar latidos…', discover: 'Buscar donos de salsichas…', contacts: 'Buscar na matilha…', ranking: 'Buscar top salchis…', profile: 'Buscar no perfil…', shop: 'Buscar produtos…', map: 'Buscar no mapa…', default: 'Buscar…' },
    empty: { chatsTitle: 'Chat Salsicheiro', chatsSubtitle: 'Selecione um chat para falar com outros donos.', contactsTitle: 'Matilha de salsichas', contactsSubtitle: 'Selecione um amigo para ver o perfil dele e do cão.', rankingTitle: 'Top Salchis', rankingSubtitle: 'Donos mais bem avaliados da comunidade.', profileTitle: 'Eu & Meu Cão', profileSubtitle: 'Edite seu perfil e os dados do seu salsicha.', goDiscover: 'Ir para Descobrir' },
    discover: { hero: 'A comunidade #1 de donos de salsichas', heroSub: 'Mini · Standard · Kaninchen · Todas as cores 🐾', filters: 'Filtros salsicheiros', searchPlaceholder: 'Procuro donos de salsichas em…', searchBtn: 'Buscar donos', noUsers: 'Nenhum dono encontrado', noUsersSub: 'Tente outro filtro ou busca', sortBy: 'Ordenar por:', noShorts: 'Este dono ainda não tem shorts', worldQueryDefault: 'Procuro donos de salsichas em Buenos Aires para playdates', clearFilters: 'Limpar filtros', filtersCleared: 'Filtros reiniciados', filtersActive: 'Filtros ativos' },
    sort: { rating: 'Melhor avaliados', active: 'Mais ativos', interests: 'Mais compatíveis' },
    actions: { bark: 'Latir', inGang: 'Na matilha', chat: 'Conversar', viewShorts: 'Ver Shorts', back: 'Voltar', close: 'Fechar', like: 'Latir ❤️', viewProfile: 'Ver perfil de', goDiscover: 'Ir para Descobrir', recordShort: 'Gravar vídeo do meu salsicha', searchCountries: 'Buscar país…', allCountries: 'Todos os países', allLanguages: 'Idioma', country: 'País', language: 'Idioma' },
    toast: { contactAdded: 'entrou na sua matilha', ratingSent: 'Avaliação enviada', chatStarted: 'Latido com', profileSaved: 'Perfil atualizado', shortPublished: 'Salchi Short publicado', likeSent: 'Você deu um latido de amor!', contactRemoved: 'Removido da matilha', localeChanged: 'Idioma alterado para', countryFilter: 'Filtrando por', countryCleared: 'Mostrando todos os países' },
    status: { online: 'Online', offline: 'Desconectado', activeNow: 'Ativo agora' },
    logo: { tagline: 'A comunidade #1 de salsichas 🐾' },
    gang: { empty: 'Sua matilha está vazia', emptySub: 'Vá ao Descobrir e latir para outros donos', count: 'na matilha', noResults: 'Sem resultados' },
    chats: { empty: 'Sem latidos ainda', emptySub: 'Descubra donos e comece a conversar', noResults: 'Sem resultados', noMessages: 'Sem mensagens', writeMessage: 'Escreva uma mensagem…', send: 'Enviar mensagem' },
    cards: { compat: 'compat. salchi', verified: 'Salchi verificado', reviews: 'avaliações', noReviews: 'Sem avaliações', vaccinated: '✅ Vacinado', notVaccinated: '⚠️ Sem vacinas' },
    profile: { edit: 'Editar perfil', save: 'Salvar alterações', myDog: 'Meu salsicha', ownerBio: 'Bio do dono', interests: 'Interesses salsicheiros', spokenLanguages: 'Idiomas que você fala', gang: 'Matilha', rating: 'Rating', interestsCount: 'Interesses', yourCountry: 'Seu país', city: 'Cidade', gallery: 'Galeria de', noResults: 'Sem resultados no seu perfil' },
    dog: { size: 'Tamanho', color: 'Cor', age: 'Idade', sex: 'Sexo', vaccinated: '✅ Vacinado', pending: '⚠️ Pendente', years: 'anos', male: 'Macho', female: 'Fêmea', sizeMini: 'Mini', sizeStandard: 'Standard', sizeKaninchen: 'Kaninchen' },
    ranking: { yourRank: 'Seu ranking salsicheiro', reviews: 'avaliações', topVerified: 'Top Salchis verificados', noResults: 'Sem resultados' },
    shorts: { videos: 'vídeos', views: 'views' },
    userProfile: { title: 'Perfil', ownerBio: 'Bio do dono', interests: 'Interesses', languages: 'Idiomas', rateTitle: 'Avaliar (1-5)', commentPlaceholder: 'Comentário…', submitRating: 'Enviar avaliação', updateRating: 'Atualizar avaliação', communityReviews: 'Avaliações da comunidade', reviewsShort: 'Avaliações', removeFromGang: 'Remover da matilha' },
    fab: {
      record: 'Gravar', publish: 'Publicar', retry: 'Repetir', tapRecord: 'Toque para gravar', tapStop: 'Toque para parar',
      startingCamera: 'Ativando câmera…', publishTitle: 'Meu salsicha em ação', you: 'Você',
      errors: {
        browserUnsupported: 'Seu navegador não permite gravar. Tente Chrome ou Firefox.',
        recordingUnavailable: 'Gravação indisponível neste navegador.',
        cameraPermission: 'Precisamos de acesso à câmera e microfone.',
        cameraNotReady: 'Câmera não pronta. Aguarde um momento.',
        recordingFailed: 'Não foi possível iniciar a gravação.',
        recordingError: 'Erro durante a gravação.',
        emptyRecording: 'Gravação vazia. Tente novamente.',
      },
    },
    countrySelector: { countriesAvailable: 'países disponíveis', noCountriesFound: 'Nenhum país encontrado' },
  },
  fr: {
    nav: { chats: 'Aboiements', discover: 'Découvrir', contacts: 'Meute', ranking: 'Top Teckels', profile: 'Mon Chien', shop: 'Boutique', map: 'Carte' },
    search: { chats: 'Chercher aboiements…', discover: 'Chercher propriétaires…', contacts: 'Chercher dans la meute…', ranking: 'Chercher top teckels…', profile: 'Chercher profil…', shop: 'Chercher produits…', map: 'Chercher sur la carte…', default: 'Chercher…' },
    empty: { chatsTitle: 'Chat Teckel', chatsSubtitle: 'Sélectionnez un chat pour parler avec d\'autres propriétaires.', contactsTitle: 'Meute de teckels', contactsSubtitle: 'Sélectionnez un ami pour voir son profil.', rankingTitle: 'Top Teckels', rankingSubtitle: 'Propriétaires les mieux notés.', profileTitle: 'Mon Chien & Moi', profileSubtitle: 'Modifiez votre profil et celui de votre teckel.', goDiscover: 'Aller à Découvrir' },
    discover: { hero: 'La communauté #1 des propriétaires de teckels', heroSub: 'Mini · Standard · Kaninchen · Toutes les couleurs 🐾', filters: 'Filtres teckel', searchPlaceholder: 'Je cherche des propriétaires à…', searchBtn: 'Chercher', noUsers: 'Aucun propriétaire trouvé', noUsersSub: 'Essayez un autre filtre', sortBy: 'Trier par :', noShorts: 'Pas encore de shorts', worldQueryDefault: 'Je cherche des propriétaires de teckels à Buenos Aires', clearFilters: 'Effacer les filtres', filtersCleared: 'Filtres réinitialisés', filtersActive: 'Filtres actifs' },
    sort: { rating: 'Mieux notés', active: 'Plus actifs', interests: 'Plus compatibles' },
    actions: { bark: 'Aboier', inGang: 'Dans la meute', chat: 'Discuter', viewShorts: 'Voir Shorts', back: 'Retour', close: 'Fermer', like: 'Aboier ❤️', viewProfile: 'Voir le profil de', goDiscover: 'Aller à Découvrir', recordShort: 'Filmer mon teckel', searchCountries: 'Chercher pays…', allCountries: 'Tous les pays', allLanguages: 'Langue', country: 'Pays', language: 'Langue' },
    toast: { contactAdded: 'a rejoint votre meute', ratingSent: 'Note envoyée', chatStarted: 'Aboiement avec', profileSaved: 'Profil mis à jour', shortPublished: 'Short publié', likeSent: 'Vous avez aboyé d\'amour !', contactRemoved: 'Retiré de la meute', localeChanged: 'Langue changée en', countryFilter: 'Filtre :', countryCleared: 'Tous les pays' },
    status: { online: 'En ligne', offline: 'Hors ligne', activeNow: 'Actif maintenant' },
    logo: { tagline: 'La communauté #1 des teckels 🐾' },
    gang: { empty: 'Meute vide', emptySub: 'Allez à Découvrir', count: 'dans la meute', noResults: 'Aucun résultat' },
    chats: { empty: 'Pas d\'aboiements', emptySub: 'Découvrez des propriétaires', noResults: 'Aucun résultat', noMessages: 'Pas de messages', writeMessage: 'Écrire un message…', send: 'Envoyer' },
    cards: { compat: 'compat. teckel', verified: 'Teckel vérifié', reviews: 'avis', noReviews: 'Pas d\'avis', vaccinated: '✅ Vacciné', notVaccinated: '⚠️ Non vacciné' },
    profile: { edit: 'Modifier profil', save: 'Enregistrer', myDog: 'Mon teckel', ownerBio: 'Bio du propriétaire', interests: 'Intérêts teckel', spokenLanguages: 'Langues parlées', gang: 'Meute', rating: 'Note', interestsCount: 'Intérêts', yourCountry: 'Votre pays', city: 'Ville', gallery: 'Galerie de', noResults: 'Aucun résultat dans votre profil' },
    dog: { size: 'Taille', color: 'Couleur', age: 'Âge', sex: 'Sexe', vaccinated: '✅ Vacciné', pending: '⚠️ En attente', years: 'ans', male: 'Mâle', female: 'Femelle', sizeMini: 'Mini', sizeStandard: 'Standard', sizeKaninchen: 'Kaninchen' },
    ranking: { yourRank: 'Votre classement teckel', reviews: 'avis', topVerified: 'Top teckels vérifiés', noResults: 'Aucun résultat' },
    shorts: { videos: 'vidéos', views: 'vues' },
    userProfile: { title: 'Profil', ownerBio: 'Bio du propriétaire', interests: 'Intérêts', languages: 'Langues', rateTitle: 'Noter (1-5)', commentPlaceholder: 'Commentaire…', submitRating: 'Envoyer la note', updateRating: 'Mettre à jour', communityReviews: 'Avis de la communauté', reviewsShort: 'Avis', removeFromGang: 'Retirer de la meute' },
    fab: {
      record: 'Filmer', publish: 'Publier', retry: 'Refaire', tapRecord: 'Appuyez pour filmer', tapStop: 'Appuyez pour arrêter',
      startingCamera: 'Activation de la caméra…', publishTitle: 'Mon teckel en action', you: 'Vous',
      errors: {
        browserUnsupported: 'Votre navigateur ne permet pas l\'enregistrement. Essayez Chrome ou Firefox.',
        recordingUnavailable: 'Enregistrement indisponible sur ce navigateur.',
        cameraPermission: 'Nous avons besoin de la caméra et du micro.',
        cameraNotReady: 'Caméra pas prête. Patientez un instant.',
        recordingFailed: 'Impossible de démarrer l\'enregistrement.',
        recordingError: 'Erreur pendant l\'enregistrement.',
        emptyRecording: 'Enregistrement vide. Réessayez.',
      },
    },
    countrySelector: { countriesAvailable: 'pays disponibles', noCountriesFound: 'Aucun pays trouvé' },
  },
  de: {
    nav: { chats: 'Bellen', discover: 'Entdecken', contacts: 'Rudel', ranking: 'Top Dackel', profile: 'Mein Hund', shop: 'Shop', map: 'Karte' },
    search: { chats: 'Bellen suchen…', discover: 'Dackelbesitzer suchen…', contacts: 'Im Rudel suchen…', ranking: 'Top Dackel suchen…', profile: 'Profil suchen…', shop: 'Produkte suchen…', map: 'Auf Karte suchen…', default: 'Suchen…' },
    empty: { chatsTitle: 'Dackel Chat', chatsSubtitle: 'Wähle einen Chat mit anderen Besitzern.', contactsTitle: 'Dackel-Rudel', contactsSubtitle: 'Wähle einen Freund für sein Profil.', rankingTitle: 'Top Dackel', rankingSubtitle: 'Bestbewertete Besitzer der Community.', profileTitle: 'Ich & Mein Dackel', profileSubtitle: 'Profil und Dackel-Daten bearbeiten.', goDiscover: 'Zu Entdecken' },
    discover: { hero: 'Die #1 Dackelbesitzer-Community', heroSub: 'Mini · Standard · Kaninchen · Alle Farben 🐾', filters: 'Dackel-Filter', searchPlaceholder: 'Suche Dackelbesitzer in…', searchBtn: 'Besitzer suchen', noUsers: 'Keine Besitzer gefunden', noUsersSub: 'Anderen Filter versuchen', sortBy: 'Sortieren:', noShorts: 'Noch keine Shorts', worldQueryDefault: 'Suche Dackelbesitzer in Buenos Aires für Playdates', clearFilters: 'Filter löschen', filtersCleared: 'Filter zurückgesetzt', filtersActive: 'Filter aktiv' },
    sort: { rating: 'Bestbewertet', active: 'Aktivste', interests: 'Kompatibelste' },
    actions: { bark: 'Bellen', inGang: 'Im Rudel', chat: 'Chatten', viewShorts: 'Shorts ansehen', back: 'Zurück', close: 'Schließen', like: 'Bellen ❤️', viewProfile: 'Profil von', goDiscover: 'Zu Entdecken', recordShort: 'Dackel-Video aufnehmen', searchCountries: 'Land suchen…', allCountries: 'Alle Länder', allLanguages: 'Sprache', country: 'Land', language: 'Sprache' },
    toast: { contactAdded: 'ist deinem Rudel beigetreten', ratingSent: 'Bewertung gesendet', chatStarted: 'Bellen mit', profileSaved: 'Profil aktualisiert', shortPublished: 'Short veröffentlicht', likeSent: 'Liebesbellen gesendet!', contactRemoved: 'Aus Rudel entfernt', localeChanged: 'Sprache geändert zu', countryFilter: 'Filter:', countryCleared: 'Alle Länder' },
    status: { online: 'Online', offline: 'Offline', activeNow: 'Jetzt aktiv' },
    logo: { tagline: 'Die #1 Dackel-Community 🐾' },
    gang: { empty: 'Rudel ist leer', emptySub: 'Geh zu Entdecken', count: 'im Rudel', noResults: 'Keine Ergebnisse' },
    chats: { empty: 'Noch kein Bellen', emptySub: 'Besitzer entdecken', noResults: 'Keine Ergebnisse', noMessages: 'Keine Nachrichten', writeMessage: 'Nachricht schreiben…', send: 'Senden' },
    cards: { compat: 'Dackel-Match', verified: 'Verifizierter Dackel', reviews: 'Bewertungen', noReviews: 'Keine Bewertungen', vaccinated: '✅ Geimpft', notVaccinated: '⚠️ Nicht geimpft' },
    profile: { edit: 'Profil bearbeiten', save: 'Speichern', myDog: 'Mein Dackel', ownerBio: 'Besitzer-Bio', interests: 'Dackel-Interessen', spokenLanguages: 'Gesprochene Sprachen', gang: 'Rudel', rating: 'Bewertung', interestsCount: 'Interessen', yourCountry: 'Dein Land', city: 'Stadt', gallery: 'Galerie von', noResults: 'Keine Treffer in deinem Profil' },
    dog: { size: 'Größe', color: 'Farbe', age: 'Alter', sex: 'Geschlecht', vaccinated: '✅ Geimpft', pending: '⚠️ Ausstehend', years: 'J.', male: 'Rüde', female: 'Hündin', sizeMini: 'Mini', sizeStandard: 'Standard', sizeKaninchen: 'Kaninchen' },
    ranking: { yourRank: 'Dein Dackel-Ranking', reviews: 'Bewertungen', topVerified: 'Top verifizierte Dackel', noResults: 'Keine Ergebnisse' },
    shorts: { videos: 'Videos', views: 'Aufrufe' },
    userProfile: { title: 'Profil', ownerBio: 'Besitzer-Bio', interests: 'Interessen', languages: 'Sprachen', rateTitle: 'Bewerten (1-5)', commentPlaceholder: 'Kommentar…', submitRating: 'Bewertung senden', updateRating: 'Bewertung aktualisieren', communityReviews: 'Community-Bewertungen', reviewsShort: 'Bewertungen', removeFromGang: 'Aus Rudel entfernen' },
    fab: {
      record: 'Aufnehmen', publish: 'Veröffentlichen', retry: 'Wiederholen', tapRecord: 'Tippen zum Aufnehmen', tapStop: 'Tippen zum Stoppen',
      startingCamera: 'Kamera wird gestartet…', publishTitle: 'Mein Dackel in Aktion', you: 'Du',
      errors: {
        browserUnsupported: 'Dein Browser kann nicht aufnehmen. Probiere Chrome oder Firefox.',
        recordingUnavailable: 'Aufnahme in diesem Browser nicht verfügbar.',
        cameraPermission: 'Wir brauchen Kamera- und Mikrofonzugriff.',
        cameraNotReady: 'Kamera nicht bereit. Bitte warten.',
        recordingFailed: 'Aufnahme konnte nicht gestartet werden.',
        recordingError: 'Fehler bei der Aufnahme.',
        emptyRecording: 'Leere Aufnahme. Bitte erneut versuchen.',
      },
    },
    countrySelector: { countriesAvailable: 'Länder verfügbar', noCountriesFound: 'Keine Länder gefunden' },
  },
  ja: {
    nav: { chats: 'ワンワン', discover: '発見', contacts: '仲間', ranking: 'トップ', profile: 'うちの子', shop: 'ショップ', map: 'マップ' },
    search: { chats: 'チャット検索…', discover: '飼い主を検索…', contacts: '仲間を検索…', ranking: 'ランキング検索…', profile: 'プロフィール検索…', shop: '商品を検索…', map: 'マップを検索…', default: '検索…' },
    empty: { chatsTitle: 'ダックスチャット', chatsSubtitle: 'チャットを選んで会話を始めましょう。', contactsTitle: 'ダックス仲間', contactsSubtitle: '友達を選んでプロフィールを見る。', rankingTitle: 'トップダックス', rankingSubtitle: 'コミュニティで高評価の飼い主。', profileTitle: 'うちの子と私', profileSubtitle: 'プロフィールと犬の情報を編集。', goDiscover: '発見へ' },
    discover: { hero: 'ダックスフンド飼い主コミュニティ #1', heroSub: 'ミニ · スタンダード · カニンヘン 🐾', filters: 'ダックスフィルター', searchPlaceholder: 'ダックスの飼い主を探す…', searchBtn: '検索', noUsers: '飼い主が見つかりません', noUsersSub: '別のフィルターを試してください', sortBy: '並び替え:', noShorts: 'ショートはまだありません', worldQueryDefault: 'ブエノスアイレスでダックスの飼い主を探す', clearFilters: 'フィルターをクリア', filtersCleared: 'フィルターをリセットしました', filtersActive: 'フィルター適用中' },
    sort: { rating: '高評価', active: 'アクティブ', interests: '相性' },
    actions: { bark: 'ワンワン', inGang: '仲間入り', chat: 'チャット', viewShorts: 'ショートを見る', back: '戻る', close: '閉じる', like: 'ワンワン ❤️', viewProfile: 'プロフィール:', goDiscover: '発見へ', recordShort: 'ダックスの動画を撮る', searchCountries: '国を検索…', allCountries: 'すべての国', allLanguages: '言語', country: '国', language: '言語' },
    toast: { contactAdded: 'が仲間に加わりました', ratingSent: '評価を送信しました', chatStarted: 'チャット:', profileSaved: 'プロフィール更新', shortPublished: 'ショート公開', likeSent: '愛のワンワン！', contactRemoved: '仲間から削除', localeChanged: '言語を変更:', countryFilter: 'フィルター:', countryCleared: 'すべての国' },
    status: { online: 'オンライン', offline: 'オフライン', activeNow: 'オンライン中' },
    logo: { tagline: 'ダックスコミュニティ #1 🐾' },
    gang: { empty: '仲間がいません', emptySub: '発見で飼い主を見つけよう', count: '人の仲間', noResults: '結果なし' },
    chats: { empty: 'チャットなし', emptySub: '飼い主を見つけてチャット', noResults: '結果なし', noMessages: 'メッセージなし', writeMessage: 'メッセージを入力…', send: '送信' },
    cards: { compat: '相性', verified: '認証済み', reviews: 'レビュー', noReviews: 'レビューなし', vaccinated: '✅ ワクチン済', notVaccinated: '⚠️ 未接種' },
    profile: { edit: 'プロフィール編集', save: '保存', myDog: 'うちのダックス', ownerBio: '飼い主の紹介', interests: '興味', spokenLanguages: '話せる言語', gang: '仲間', rating: '評価', interestsCount: '興味', yourCountry: '国', city: '都市', gallery: 'ギャラリー', noResults: 'プロフィールに一致なし' },
    dog: { size: 'サイズ', color: '色', age: '年齢', sex: '性別', vaccinated: '✅ ワクチン済', pending: '⚠️ 未接種', years: '歳', male: 'オス', female: 'メス', sizeMini: 'ミニ', sizeStandard: 'スタンダード', sizeKaninchen: 'カニンヘン' },
    ranking: { yourRank: 'あなたのランキング', reviews: 'レビュー', topVerified: '認証済みトップ', noResults: '結果なし' },
    shorts: { videos: '動画', views: '回視聴' },
    userProfile: { title: 'プロフィール', ownerBio: '飼い主の紹介', interests: '興味', languages: '言語', rateTitle: '評価 (1-5)', commentPlaceholder: 'コメント…', submitRating: '評価を送信', updateRating: '評価を更新', communityReviews: 'コミュニティのレビュー', reviewsShort: 'レビュー', removeFromGang: '仲間から削除' },
    fab: {
      record: '撮影', publish: '公開', retry: 'やり直し', tapRecord: 'タップで撮影', tapStop: 'タップで停止',
      startingCamera: 'カメラを起動中…', publishTitle: 'うちの子の動画', you: 'あなた',
      errors: {
        browserUnsupported: 'このブラウザでは撮影できません。ChromeまたはFirefoxをお試しください。',
        recordingUnavailable: 'このブラウザでは録画できません。',
        cameraPermission: 'カメラとマイクへのアクセスが必要です。',
        cameraNotReady: 'カメラの準備中です。少々お待ちください。',
        recordingFailed: '録画を開始できませんでした。',
        recordingError: '録画中にエラーが発生しました。',
        emptyRecording: '録画が空です。もう一度お試しください。',
      },
    },
    countrySelector: { countriesAvailable: '件の国', noCountriesFound: '国が見つかりません' },
  },
}