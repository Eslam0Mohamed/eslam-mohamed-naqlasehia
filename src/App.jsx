import { Provider, useSelector } from "react-redux"
import { myStore } from "./store/store"
import ProductsPage from "./pages/ProductsPage"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { useEffect, useState } from "react"
function App() {
const [theme,setTheme] = useState(localStorage.getItem("theme") || "light")
function onToggleDarkMode(){
setTheme(theme === "light" ? "dark" :"light")
}
  useEffect(() => {
    if (theme == "dark") {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme","dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme","light")
    }
  }, [theme])



  return <>


  <Provider store={myStore}>
    <div className=" min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-colors">
    <Navbar theme={theme} onToggleDarkMode={onToggleDarkMode}></Navbar>
<ProductsPage></ProductsPage>
<Footer></Footer>
    </div>
  </Provider>
  </>
}

export default App
