import React from 'react'
import Fila from './Fila'


const Tabla = ({productos}) => {
  return (
    <>
        <h2 className="text-2xl font-black text-blue-600">Listado de productos</h2>
        <div className="overflow-x-auto w-full">
            <table>
                <thead className="min-w-full text-sm text-left text-gray-700 border border-grey-300 rounded-lg shadow-md">
                    <tr className="bg-gray-100 text-gray-900 uppercase font-semibold"> 
                        <th className="px-4 py-3 border-b">Nombre de producto</th>
                        <th className="px-4 py-3 border-b">Categoría</th>
                        <th className="px-4 py-3 border-b">Precio</th>
                        <th className="px-4 py-3 border-b">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                     { productos.map(
                        producto => (
                            <Fila producto={producto} key={producto.id} />
                        )
                    )}
                </tbody>
            </table>
        </div>
       
        
    </>
  )
}

export default Tabla