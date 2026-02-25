import React from 'react'
import Formulario from './components/Formulario'
import Tabla from './components/Tabla'
import productos from './constants/productos.js'

const App = () => {
  return (
    <>
    <div className="container mx-auto">
       <h1 className='text-red-500 hover:text-red-700 text-3xl font-bold cursor-pointer'>App</h1>

       <Formulario />
       <Tabla productos={productos} />
    </div>
   

  </>
  )
}

export default App