
import { useEffect, useState } from 'react'
import type { Crypto } from '../types/crypto'
import type { AppStatus } from '../types/app'
import type { Currency } from '../types/api'

import QueryControls from '../Components/QueryControls'
import StatusMessage from '../Components/StatusMessage'
import CryptoList from '../Components/CryptoList'

import { fetchCryptos } from '../services/cryptoService'
import { useFavoritesStore } from '../store/favoritesStore'

function HomePage() {
  const [cryptos, setCryptos] = useState<Crypto[]>([])

  const [searchTerm, setSearchTerm] = useState('')
  const [submittedSearch, setSubmittedSearch] = useState('')

  const [selectedCurrency, setSelectedCurrency] =
    useState<Currency>('usd')

  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const favoriteIds = useFavoritesStore(
    (state) => state.favoriteIds
  )

  const [status, setStatus] = useState<AppStatus>('initial')
  const [errorMessage, setErrorMessage] = useState('')

  const [requestKey, setRequestKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCryptos() {
      setStatus('loading')
      setErrorMessage('')

      try {
        const result = await fetchCryptos(
          selectedCurrency,
          controller.signal,
        )

        setCryptos(result)

        setStatus(result.length > 0 ? 'success' : 'empty')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Ocurrió un error inesperado al consultar las cotizaciones.',
        )

        setStatus('error')
      }
    }

    loadCryptos()

    return () => {
      controller.abort()
    }
  }, [selectedCurrency, requestKey])

  const filteredCryptos = cryptos.filter((crypto) => {
    const matchesSearch = crypto.name
      .toLowerCase()
      .includes(submittedSearch.toLowerCase())

    const matchesFavorites =
      !onlyFavorites || favoriteIds.includes(crypto.id)

    return matchesSearch && matchesFavorites
  })

  function handleSearch() {
    setSubmittedSearch(searchTerm.trim())
  }

  function handleRetry() {
    setRequestKey((previous) => previous + 1)
  }

  return (
    <main className="container main-content">
      <section className="intro">
        <p className="eyebrow">MERCADO CRIPTO</p>

        <h1>
          Explorá el mercado de criptomonedas
        </h1>

        <p className="intro-text">
          Consultá las cotizaciones de Bitcoin, Ethereum y Solana
          en tiempo real, según la moneda seleccionada.
        </p>
      </section>

      <QueryControls
        searchTerm={searchTerm}
        selectedCurrency={selectedCurrency}
        onlyFavorites={onlyFavorites}
        onSearchChange={setSearchTerm}
        onCurrencyChange={setSelectedCurrency}
        onFavoritesChange={setOnlyFavorites}
        onSearch={handleSearch}
      />

      <section className="results-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MERCADO ACTUAL</p>
            <h2>Cotizaciones disponibles</h2>
          </div>

          <span className="currency-label">
            {selectedCurrency.toUpperCase()}
          </span>
        </div>

        <StatusMessage
          status={status}
          errorMessage={errorMessage}
          resultCount={filteredCryptos.length}
          onRetry={handleRetry}
        />

        {status === 'success' && (
          <CryptoList
            cryptos={filteredCryptos}
            currency={selectedCurrency}
          />
        )}
      </section>
    </main>
  )
}

export default HomePage
