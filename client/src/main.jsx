import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <Provider store={store}>
    <App />
    
<Toaster
  position="top-right"
  closeButton
  toastOptions={{
    classNames: {
      toast: "",

      success:
        "bg-green-50 text-green-900 border border-green-400 rounded-md shadow",
      error:
        "bg-red-50 text-red-900 border border-red-400 rounded-md shadow",
    },
  }}
/>
    </Provider>
    
  </StrictMode>,
)
