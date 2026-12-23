

import "./Carrito.css"

function Carrito({ carrito }) {
    return (
        <main>
            <h1>Mi pedido</h1>

            {carrito.map((producto)=> (
                <div key={producto.id} className="item_Carrito">
                    <span className="nombre_Carrito">{producto.nombre}</span>
                    <span className="precio_Carrito">${producto.precio}</span>
                </div>
            ))}    

        </main>
    )
}

export default Carrito