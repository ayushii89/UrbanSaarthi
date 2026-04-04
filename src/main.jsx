import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { LangProvider } from './context/LangContext'
import './index.css'
import './dark-mode.css'
import App from './App.jsx'
import ErrorLogger from './components/ErrorLogger.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ErrorLogger>
            <BrowserRouter>
                <ThemeProvider>
                    <LangProvider>
                        <App />
                    </LangProvider>
                </ThemeProvider>
            </BrowserRouter>
        </ErrorLogger>
    </StrictMode>,
)
