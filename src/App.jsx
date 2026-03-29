import { Suspense } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Models from './Components/Models'
import Navbar from './Components/Navbar/Navbar'
import { ToastContainer } from 'react-toastify'
import Footer from './Components/Footer'
import { MutatingDots } from 'react-loader-spinner'

function App() {
  // dataload
const dataLoad = fetch('/models.json').then(res=> res.json())
  return (
    <>
    <header>
      <Navbar></Navbar>
      <Banner></Banner>
    </header>
    <main>
      <Suspense 
  fallback={
    <div className="flex justify-center items-center min-h-[50vh] w-full">
        <MutatingDots
          visible={true}
          height="100"
          width="100"
          color="#4fa94d"
          secondaryColor="#4fa94d"
          radius="12.5"
          ariaLabel="mutating-dots-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
    </div>
  }
>
    <Models dataLoad={dataLoad}></Models>
</Suspense>
    </main>
    <footer>
      <Footer></Footer>
    </footer>
    <ToastContainer></ToastContainer>
    </>
  )
}

export default App
