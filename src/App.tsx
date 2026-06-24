import { useState, useCallback, useEffect } from 'react'
import type { Tab, User } from './types'
import { useStore } from './hooks/useStore'
import { usePremium } from './hooks/usePremium'
import { usePushNotifications } from './hooks/usePushNotifications'
import { useDiscoverFilters } from './hooks/useDiscoverFilters'
import { CURRENT_USER_ID } from './data/mockData'
import type { DiscoverChipId, DiscoverSubTabId, SortOptionId } from './data/discoverConstants'
import { parseWorldSearch } from './utils/search'
import { useI18n } from './i18n/I18nContext'
import type { Locale } from './i18n/types'
import { UI_LOCALES, TRANSLATIONS } from './i18n/translations'
import { SidebarHeader } from './components/SidebarHeader'
import { BottomNav } from './components/BottomNav'
import { AppTopBar } from './components/AppTopBar'
import { DiscoverSidebar } from './components/DiscoverSidebar'
import { DiscoverMainPanel } from './components/DiscoverMainPanel'
import { MainEmptyPanel } from './components/MainEmptyPanel'
import { ChatList } from './components/ChatList'
import { ChatWindow } from './components/ChatWindow'
import { ContactsList } from './components/ContactsList'
import { ProfileView } from './components/ProfileView'
import { RankingView } from './components/RankingView'
import { UserProfile } from './components/UserProfile'
import { Toast } from './components/Toast'
import { WelcomeModal } from './components/WelcomeModal'
import { AppFooter } from './components/AppFooter'
import { PremiumFloatingButton } from './components/PremiumFloatingButton'
import { PremiumModal } from './components/PremiumModal'
import { TiendaSalchichera } from './components/TiendaSalchichera'
import { SalchiMap } from './components/SalchiMap'
import { PushNotificationToast } from './components/PushNotificationToast'
import { useDocumentMeta } from './hooks/useDocumentMeta'
import { shareSalchiChat } from './utils/share'

function App() {
  const store = useStore()
  const premium = usePremium()
  const push = usePushNotifications(premium.isPremium)
  const { t } = useI18n()
  const [tab, setTab] = useState<Tab>('discover')
  useDocumentMeta(tab)
  const [activeChatId, setActiveChatId] = useState<string | null>(null)
  const [returnTab, setReturnTab] = useState<Tab | null>(null)
  const [viewingUser, setViewingUser] = useState<User | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [premiumModalOpen, setPremiumModalOpen] = useState(false)
  const [recorderOpen, setRecorderOpen] = useState(false)

  const [discoverChip, setDiscoverChip] = useState<DiscoverChipId>('all')
  const [filterCountry, setFilterCountry] = useState('')
  const [worldQuery, setWorldQuery] = useState(t.discover.worldQueryDefault)
  const [worldCriteria, setWorldCriteria] = useState<ReturnType<typeof parseWorldSearch> | null>(null)
  const [discoverSubTab, setDiscoverSubTab] = useState<DiscoverSubTabId>('recommended')
  const [sortBy, setSortBy] = useState<SortOptionId>('rating')
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2800)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((msg: string) => setToast(msg), [])
  const openPremium = useCallback(() => setPremiumModalOpen(true), [])

  const unreadChats = store.chats.filter(c => c.unread > 0).length

  const contactUsers = store.contacts
    .map(id => store.getUser(id))
    .filter((u): u is User => !!u)

  const discoverUsers = useDiscoverFilters({
    users: store.allUsers,
    myProfile: store.myProfile,
    searchQuery,
    activeChip: discoverChip,
    filterCountry,
    worldCriteria,
    subTab: discoverSubTab,
    sortBy,
    getUserRating: store.getUserRating,
  })

  const activeChat = activeChatId ? store.chats.find(c => c.id === activeChatId) : null
  const chatPartnerId = activeChat?.participantIds.find(id => id !== CURRENT_USER_ID) ?? ''
  const chatPartner = chatPartnerId ? store.getUser(chatPartnerId) : undefined
  const chatMessages = activeChatId ? store.messages.filter(m => m.chatId === activeChatId) : []

  const handleTabChange = useCallback((nextTab: Tab) => {
    setTab(nextTab)
    setViewingUser(null)
    if (nextTab !== 'chats') {
      setActiveChatId(null)
      setReturnTab(null)
    }
    if (nextTab !== tab) setSearchQuery('')
  }, [tab])

  const handleAddContact = useCallback((userId: string) => {
    if (store.isContact(userId)) return
    store.addContact(userId)
    const name = store.getUser(userId)?.name ?? 'Usuario'
    showToast(`🐶 ${name} ${t.toast.contactAdded}`)
  }, [store, showToast, t.toast.contactAdded])

  const handleRateUser = useCallback((userId: string, score: number, comment?: string) => {
    store.rateUser(userId, score, comment)
    showToast(`✓ ${t.toast.ratingSent}`)
  }, [store, showToast, t.toast.ratingSent])

  const handleStartChat = useCallback((userId: string) => {
    const existingChats = store.chats.filter(
      c => c.participantIds.includes(CURRENT_USER_ID) && c.participantIds.includes(userId),
    )
    if (!premium.isPremium && existingChats.length === 0 && store.chats.length >= 1) {
      openPremium()
      showToast('👑 Chat privado ilimitado es Premium')
      return
    }

    const chatId = store.startChat(userId)
    if (!chatId) return
    setReturnTab(tab)
    setActiveChatId(chatId)
    setTab('chats')
    setViewingUser(null)
    const name = store.getUser(userId)?.name ?? 'Usuario'
    showToast(`🐾 ${t.toast.chatStarted} ${name}`)
  }, [store, tab, showToast, t.toast.chatStarted, premium.isPremium, openPremium])

  const handleChatBack = useCallback(() => {
    setActiveChatId(null)
    if (returnTab && returnTab !== 'chats') setTab(returnTab)
    setReturnTab(null)
  }, [returnTab])

  const handleGoHome = useCallback(() => {
    setTab('discover')
    setActiveChatId(null)
    setReturnTab(null)
    setViewingUser(null)
  }, [])

  const handleGlobalBack = useCallback(() => {
    if (viewingUser) {
      setViewingUser(null)
      return
    }
    if (activeChatId) {
      handleChatBack()
      return
    }
    if (tab !== 'discover') setTab('discover')
  }, [viewingUser, activeChatId, tab, handleChatBack])

  const handleFilterCountryChange = useCallback((country: string) => {
    setFilterCountry(country)
    if (country) {
      showToast(`🌍 ${t.toast.countryFilter} ${country}`)
    } else {
      showToast(`🌍 ${t.toast.countryCleared}`)
    }
  }, [showToast, t.toast.countryFilter, t.toast.countryCleared])

  const handleRecordVideo = useCallback(() => {
    setTab('discover')
    setRecorderOpen(true)
  }, [])

  const handlePremiumSubscribe = useCallback(async () => {
    await premium.subscribe()
    showToast('👑 ¡Bienvenido a Salchi Premium!')
  }, [premium, showToast])

  const showBack = !!viewingUser || !!activeChatId || tab !== 'discover'

  const showProfileInPanel = !!viewingUser && (tab === 'contacts' || tab === 'ranking')
  const showChatInMain = tab === 'chats' && activeChatId && chatPartner
  const showMapInMain = tab === 'map'
  const showShopInMain = tab === 'shop'
  const hasMobileDetail = !!(showChatInMain || showProfileInPanel || showMapInMain || showShopInMain)
  const mobileShowMain = tab === 'discover' || hasMobileDetail

  const handleShare = useCallback(async () => {
    const ok = await shareSalchiChat(t.meta.description)
    showToast(ok ? `🔗 ${t.toastShare.copied}` : t.toastShare.failed)
  }, [t.meta.description, t.toastShare, showToast])

  const hasActiveFilters = !!(
    filterCountry || worldCriteria || discoverChip !== 'all' || searchQuery.trim()
  )

  const handleClearFilters = useCallback(() => {
    setDiscoverChip('all')
    setFilterCountry('')
    setWorldCriteria(null)
    setWorldQuery(t.discover.worldQueryDefault)
    setSearchQuery('')
    showToast(`✓ ${t.discover.filtersCleared}`)
  }, [t.discover.worldQueryDefault, t.discover.filtersCleared, showToast])

  const sidebarActiveTab: Tab | null = tab

  const searchPlaceholders: Record<Tab, string> = {
    chats: t.search.chats,
    discover: t.search.discover,
    contacts: t.search.contacts,
    ranking: t.search.ranking,
    profile: t.search.profile,
    shop: t.search.shop,
    map: t.search.map,
  }

  const emptyPanels: Partial<Record<Tab, { title: string; subtitle: string }>> = {
    chats: { title: t.empty.chatsTitle, subtitle: t.empty.chatsSubtitle },
    contacts: { title: t.empty.contactsTitle, subtitle: t.empty.contactsSubtitle },
    ranking: { title: t.empty.rankingTitle, subtitle: t.empty.rankingSubtitle },
    profile: { title: t.empty.profileTitle, subtitle: t.empty.profileSubtitle },
  }

  return (
    <div className="h-full flex flex-col bg-app max-w-[1680px] mx-auto">
      <AppTopBar
        filterCountry={filterCountry}
        onFilterCountryChange={handleFilterCountryChange}
        onLocaleChange={(nextLocale: Locale) => {
          const label = UI_LOCALES.find(l => l.id === nextLocale)?.label ?? nextLocale.toUpperCase()
          setWorldQuery(TRANSLATIONS[nextLocale].discover.worldQueryDefault)
          showToast(`🌐 ${TRANSLATIONS[nextLocale].toast.localeChanged} ${label}`)
        }}
      />

      <div className="flex-1 flex overflow-hidden min-h-0">
        <aside className={`${mobileShowMain ? 'max-lg:hidden' : 'max-lg:flex'} lg:flex w-full lg:w-[25%] lg:min-w-[300px] lg:max-w-[380px] flex-col min-h-0 overflow-hidden bg-surface border-r border-border/70 shrink-0 shadow-[2px_0_24px_rgba(26,18,11,0.03)]`}>
          <SidebarHeader
            activeTab={sidebarActiveTab}
            onTabChange={handleTabChange}
            onGoHome={handleGoHome}
            onBack={handleGlobalBack}
            showBack={showBack}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder={searchPlaceholders[tab]}
          />

          {tab === 'discover' && (
            <DiscoverSidebar
              className="hidden lg:flex"
              activeChip={discoverChip}
              onChipChange={chip => { setDiscoverChip(chip); setWorldCriteria(null) }}
              worldQuery={worldQuery}
              onWorldQueryChange={setWorldQuery}
              onWorldSearch={criteria => {
                setWorldCriteria(criteria)
                if (criteria.countries.length === 1) setFilterCountry(criteria.countries[0])
              }}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
            />
          )}
          {tab === 'chats' && (
            <ChatList
              chats={store.chats}
              searchQuery={searchQuery}
              getUser={store.getUser}
              getUserRating={store.getUserRating}
              activeChatId={activeChatId}
              onSelectChat={id => { setReturnTab(null); setActiveChatId(id); store.markChatRead(id) }}
              onGoDiscover={() => handleTabChange('discover')}
            />
          )}
          {tab === 'contacts' && (
            <ContactsList
              contacts={contactUsers}
              searchQuery={searchQuery}
              selectedUserId={viewingUser?.id}
              getUserRating={store.getUserRating}
              onViewUser={setViewingUser}
              onStartChat={handleStartChat}
              onAddContact={handleAddContact}
              onGoDiscover={() => handleTabChange('discover')}
            />
          )}
          {tab === 'ranking' && (
            <RankingView
              users={store.allUsers}
              searchQuery={searchQuery}
              selectedUserId={viewingUser?.id}
              getUserRating={store.getUserRating}
              isContact={store.isContact}
              onViewUser={setViewingUser}
              onAddContact={handleAddContact}
              onStartChat={handleStartChat}
              myRating={store.getUserRating(CURRENT_USER_ID)}
            />
          )}
          {tab === 'profile' && (
            <ProfileView
              profile={store.myProfile}
              searchQuery={searchQuery}
              rating={store.getUserRating(CURRENT_USER_ID)}
              contactCount={store.contacts.length}
              isPremium={premium.isPremium}
              onUpdate={store.updateProfile}
              onUpdateDog={store.updateDog}
              onAddInterest={store.addInterest}
              onRemoveInterest={store.removeInterest}
              onAddLanguage={store.addLanguage}
              onRemoveLanguage={store.removeLanguage}
              onSaved={() => showToast(`✓ ${t.toast.profileSaved}`)}
              onUpgrade={openPremium}
              onRecordVideo={handleRecordVideo}
              notifications={push.notifications}
              unreadNotifications={push.unreadCount}
              notificationPermission={push.permission}
              onRequestNotifications={push.requestPermission}
              onMarkNotificationRead={push.markRead}
              onMarkAllNotificationsRead={push.markAllRead}
            />
          )}
          {tab === 'shop' && (
            <div className="flex-1 flex items-center justify-center p-6 text-center text-sm text-muted">
              <p>Seleccioná productos en el panel principal →</p>
            </div>
          )}
          {tab === 'map' && (
            <div className="flex-1 flex items-center justify-center p-6 text-center text-sm text-muted">
              <p>Mapa de salchicheros en el panel principal →</p>
            </div>
          )}
        </aside>

        <main id="main-content" className={`${mobileShowMain ? 'flex' : 'max-lg:hidden'} lg:flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden bg-app`}>
          {tab === 'discover' && (
            <DiscoverMainPanel
              users={discoverUsers}
              ownerName={store.myProfile.name}
              dogName={store.myProfile.dog.name}
              allShorts={store.shorts}
              activeChip={discoverChip}
              subTab={discoverSubTab}
              sortBy={sortBy}
              onSubTabChange={setDiscoverSubTab}
              onSortChange={setSortBy}
              isContact={store.isContact}
              getUser={store.getUser}
              onViewUser={setViewingUser}
              onAddContact={handleAddContact}
              onStartChat={handleStartChat}
              onPublishShort={data => { store.addShort(data); showToast(`🌭 ${t.toast.shortPublished}`) }}
              onLikeShort={store.likeShort}
              onToast={showToast}
              onChipChange={chip => { setDiscoverChip(chip); setWorldCriteria(null) }}
              worldQuery={worldQuery}
              onWorldQueryChange={setWorldQuery}
              onWorldSearch={criteria => {
                setWorldCriteria(criteria)
                if (criteria.countries.length === 1) setFilterCountry(criteria.countries[0])
              }}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              hasActiveFilters={hasActiveFilters}
              filterCountry={filterCountry}
              onClearFilters={handleClearFilters}
              isPremium={premium.isPremium}
              onUpgrade={openPremium}
              recorderOpen={recorderOpen}
              onRecorderOpenConsumed={() => setRecorderOpen(false)}
            />
          )}
          {showMapInMain && (
            <SalchiMap
              users={store.allUsers}
              myProfile={store.myProfile}
              isPremium={premium.isPremium}
              onUpgrade={openPremium}
              onViewUser={setViewingUser}
              onStartChat={handleStartChat}
            />
          )}
          {showShopInMain && (
            <TiendaSalchichera
              isPremium={premium.isPremium}
              onUpgrade={openPremium}
              searchQuery={searchQuery}
            />
          )}
          {showChatInMain && chatPartner && (
            <ChatWindow
              user={chatPartner}
              messages={chatMessages}
              onBack={handleChatBack}
              onSend={text => store.sendMessage(activeChatId!, text)}
              onViewProfile={() => setViewingUser(chatPartner)}
            />
          )}
          {showProfileInPanel && viewingUser && (
            <UserProfile
              variant="panel"
              panelTitle={tab === 'ranking' ? t.empty.rankingTitle : t.empty.contactsTitle}
              user={viewingUser}
              rating={store.getUserRating(viewingUser.id)}
              myRating={store.getMyRatingFor(viewingUser.id)}
              ratings={store.ratings}
              getUserName={id => store.getUser(id)?.name ?? 'Usuario'}
              isContact={store.isContact(viewingUser.id)}
              isMe={viewingUser.id === CURRENT_USER_ID}
              onClose={() => setViewingUser(null)}
              onAddContact={() => handleAddContact(viewingUser.id)}
              onRemoveContact={() => { store.removeContact(viewingUser.id); showToast(t.toast.contactRemoved) }}
              onStartChat={() => handleStartChat(viewingUser.id)}
              onRate={(score, comment) => handleRateUser(viewingUser.id, score, comment)}
            />
          )}
          {tab !== 'discover' && !showChatInMain && !showProfileInPanel && !showMapInMain && !showShopInMain && emptyPanels[tab] && (
            <MainEmptyPanel
              title={emptyPanels[tab]!.title}
              subtitle={emptyPanels[tab]!.subtitle}
              actionLabel={tab === 'chats' || tab === 'contacts' ? t.empty.goDiscover : undefined}
              onAction={tab === 'chats' || tab === 'contacts' ? () => handleTabChange('discover') : undefined}
            />
          )}
        </main>
      </div>

      <AppFooter onShare={handleShare} hiddenOnMobile={tab === 'discover'} />
      <BottomNav active={tab} onChange={handleTabChange} unreadChats={unreadChats} />

      <PremiumFloatingButton isPremium={premium.isPremium} onClick={openPremium} />

      {viewingUser && tab !== 'contacts' && tab !== 'ranking' && (
        <UserProfile
          user={viewingUser}
          rating={store.getUserRating(viewingUser.id)}
          myRating={store.getMyRatingFor(viewingUser.id)}
          ratings={store.ratings}
          getUserName={id => store.getUser(id)?.name ?? 'Usuario'}
          isContact={store.isContact(viewingUser.id)}
          isMe={viewingUser.id === CURRENT_USER_ID}
          onClose={() => setViewingUser(null)}
          onAddContact={() => handleAddContact(viewingUser.id)}
          onRemoveContact={() => { store.removeContact(viewingUser.id); showToast(t.toast.contactRemoved) }}
          onStartChat={() => handleStartChat(viewingUser.id)}
          onRate={(score, comment) => handleRateUser(viewingUser.id, score, comment)}
        />
      )}

      <PremiumModal
        open={premiumModalOpen}
        onClose={() => setPremiumModalOpen(false)}
        isPremium={premium.isPremium}
        onSubscribe={handlePremiumSubscribe}
        onCancel={premium.cancel}
      />

      {push.activeToast && (
        <PushNotificationToast
          notification={push.activeToast}
          onDismiss={push.dismissToast}
          onClick={() => {
            push.markRead(push.activeToast!.id)
            push.dismissToast()
            if (push.activeToast?.type === 'shop') handleTabChange('shop')
            else if (push.activeToast?.type === 'playdate') handleTabChange('map')
            else if (push.activeToast?.type === 'premium') openPremium()
          }}
        />
      )}

      <WelcomeModal onShare={handleShare} />
      {toast && <Toast message={toast} />}
    </div>
  )
}

export default App