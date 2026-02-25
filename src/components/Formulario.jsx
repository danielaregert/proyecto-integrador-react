import React from 'react'

const Formulario = () => {
  return (
    <>
    <h2 className="text-2xl font-black text-blue-600 mb-3">Formulario de Carga y edición</h2>
    <form className="border border-blue-500 rounded-2xl w-full max-w-md px-6 py-4  mb-10">
        <div className="mb-4">
            <label htmlFor="" className="block text-sm font-medium text-grey-700 bottom-1">Nombre</label>
            <input type="text" name="" id="" className="w-full px-3 py-4 border border-grey-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"/>
        </div>
        <div className="mb-4">
            <label htmlFor="" className="block text-sm font-medium text-grey-700 bottom-1">Categoria</label>
            <input type="text" name="" id="" className="w-full px-3 py-4 border border-grey-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"/>
        </div>
        <div className="mb-4">
            <label htmlFor="" className="block text-sm font-medium text-grey-700 bottom-1">Precio</label>
            <input type="text" name="" id="" className="w-full px-3 py-4 border border-grey-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"/>
        </div>
        { /* Campo nombre */}
        { /* Campo categoria */}
        { /* Campo precio */}
        { /* Campo botones */} 
        <div className="flex gap-3">
            <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer">Cargar o editar</button>
            <button className="bg-red-500  text-white px-4 py-2 rounded-lg hover:bg-red-600 cursor-pointer">Reiniciar</button>
        </div>
    </form>
    </>
    
  )
}

export default Formulario