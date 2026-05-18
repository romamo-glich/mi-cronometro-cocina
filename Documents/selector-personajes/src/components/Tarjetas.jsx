import React from "react";
const Tarjetas = ({ personaje }) => {
    if (!personaje) {
        return <p className="placeholder">Selecciona un personaje</p>
    }
    return (
        <div className="tarjeta">
            <div className="tarjeta-header">
                <spam className='emoji'>{personaje.emoji}</spam>
                <h2>{personaje.nombre}</h2>
            </div>
            <hr />
            <div className="tarjeta-body">

                <p><strong>Arma:</strong>{personaje.arma}</p> 
                <br />
                <p><strong>Habilidad:</strong>{personaje.ataque}</p>
                <br />
                <p><strong>Energia:</strong>{personaje.energia}</p>

            </div >
           
       </div>
        );
};
export default Tarjetas;