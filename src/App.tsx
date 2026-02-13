import type { PropsWithChildren } from "react"
import Header from "./components/layouts/header"
import Footer from "./components/layouts/footer"
// import TestComponent from "./components/test"

const App = ({ children }: PropsWithChildren) => {

  return (
    <div className="bg-linear-to-br from-background to-muted">
      <Header />
      {/* <TestComponent/> */}
      <main className="min-h-screen container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default App
