import { useState, useEffect } from "react";


function Pantalla({segundos}) {


    return (

        <div className="pantalla-contenedor">
            <h2>Han pasado <strong>{segundos} </strong>segundos</h2>
        </div>
    );
}

export default Pantalla;