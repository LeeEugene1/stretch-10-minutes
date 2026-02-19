import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TDSMobileProvider } from '@toss/tds-mobile'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import { IntroPage, StartPage } from './App.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <IntroPage />,
  },
  {
    path: '/start',
    element: <StartPage />,
  },
  {
    path: '*',
    element: <IntroPage />,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TDSMobileProvider
      userAgent={{
        colorPreference: 'light',
        fontA11y: undefined,
        fontScale: 1,
        isAndroid: false,
        isIOS: true,
      }}
    >
      <RouterProvider router={router} />
    </TDSMobileProvider>
  </StrictMode>,
)
