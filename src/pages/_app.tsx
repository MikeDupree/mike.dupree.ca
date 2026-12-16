import type { AppProps } from 'next/app'
import '../styles/globals.css'
import '../styles/dracula.css';
import Layout from '../components/Layout';
import { createTheme, NextUIProvider } from "@nextui-org/react"

// 2. Call `createTheme` and pass your custom theme values
const theme = createTheme({
  type: "dark", // it could be "light" or "dark"
  theme: {
    colors: {
      primary: '#4ADE7B',
      secondary: '#5e1297',
      error: '#FCC5D8',
    },
  }
})
export default function App({ Component, pageProps }: AppProps) {
  return <NextUIProvider theme={theme}><main><Layout><Component {...pageProps} /></Layout></main></NextUIProvider>
}
