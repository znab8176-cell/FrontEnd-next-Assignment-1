import { AuthProvider } from '@/context/AuthContext'
import Header from '@/components/Header'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import '@/styles/globals.css'

export const metadata = {
  title: "Elite Men's Fashion - Premium Clothing & Accessories",
  description: "Discover premium men's fashion with Elite Men's Fashion. Shop the latest trends in clothing, shoes, and accessories.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet" />
      </head>
      <body>
        <AuthProvider>
          <div className="App">
            <Header />
            <Nav />
            <main className="main-content">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}

