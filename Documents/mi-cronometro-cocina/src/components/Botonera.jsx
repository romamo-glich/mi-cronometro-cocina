import { useState, useEffect } from "react";

function Botonera ({setActivo, setSegundos}) {

return (
<div className="botonera-contenedor">
<button onClick={() => setActivo(true)}>Empezar</button>
<button onClick={() => setActivo(false)}>Parar</button>
<button onClick={()=> {setActivo(false); setSegundos(0); }}>Reiniciar</button>
</div>




);



}


export default Botonera;