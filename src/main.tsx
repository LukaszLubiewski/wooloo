import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import AuthContextProvider from './contexts/AuthContext.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'leaflet/dist/leaflet.css';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

const stripe = loadStripe('pk_test_51RnwoiBLYwtKX1ncn9qfp0WwJQypTBj3RLoNXrcN9PtbwwHoN2kEenJ2yrMAAbOEWeSxfreMNzvPNFMf2sPKS4mT00S81KRJCM');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Elements stripe={stripe}>
      <AuthContextProvider>
        <App />
      </AuthContextProvider>
    </Elements>

   
  </StrictMode>,
)
