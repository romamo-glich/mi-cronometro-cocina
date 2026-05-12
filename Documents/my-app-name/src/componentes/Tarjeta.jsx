function Tarjeta(props) {
  return ( 
  <div className="tarjeta">
    <h3>Mi nombre es, {props.nombre}</h3>
    <p>mi edad es, {props.edad} </p> 
  </div>
  );
}
export default Tarjeta;