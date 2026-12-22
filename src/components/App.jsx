import React from 'react'

import { useExternalBridge } from 'cozy-external-bridge-container'
import flag from 'cozy-flags'

import { NotConfigured } from '@/components/NotConfigured'

/**
 * Name of the Cozy flag that holds the URL of the embedded n8n service.
 * It must be set on the instance (or globally) for the wrapper to display
 * anything, e.g. `https://n8n.example.org`.
 */
export const EMBEDDED_APP_URL_FLAG = 'n8n.embedded-app-url'

export const App = () => {
  const embeddedAppUrl = flag.useFlag(EMBEDDED_APP_URL_FLAG)

  if (!embeddedAppUrl) {
    return <NotConfigured flagName={EMBEDDED_APP_URL_FLAG} />
  }

  return <EmbeddedApp url={embeddedAppUrl} />
}

const EmbeddedApp = ({ url }) => {
  const { isReady, urlToLoad } = useExternalBridge(url)

  // We can not return null if bridge is not ready because to setup
  // the bridge we need iframe HTML element
  return (
    <iframe
      id="embeddedApp"
      data-testid="embedded-app"
      title="n8n"
      src={isReady ? urlToLoad : null}
      allow="clipboard-read; clipboard-write"
    />
  )
}
