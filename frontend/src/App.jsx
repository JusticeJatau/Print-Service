import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import HandoutContext from './context/HandoutContext'
import AppRoutes from './routes/AppRoutes'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <HandoutContext>
          <Toaster position="top-right" />
          <AppRoutes />
        </HandoutContext>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App