import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { privateRoutes, publicRoutes } from "./routes";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from 'react-redux'
import store from './redux/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App>
          <Routes>
            {privateRoutes.map(({ path, Component }) => (
              <Route
                key={path}
                path={path}
                element={

                  <Suspense fallback={<div>Loading...</div>}>
                    <ProtectedRoute>
                      <Component />
                    </ProtectedRoute>
                  </Suspense>
                }
              />
            ))}
            {publicRoutes.map(({ path, Component }) => (
              <Route
                key={path}
                path={path}
                element={
                  <Suspense fallback={<div>Loading...</div>}><Component /></Suspense>
                }
              />
            ))}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </App>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
