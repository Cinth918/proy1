import Acordeon from "../../componentes/Acordeon"
import Carrusel from "../../componentes/Carrusel";
function Historia(){
 return(
    <div>
      <p className="p-3">Conoce el origen y la evolución del Día Internacional del Trabajador, una fecha que nació de las luchas obreras por mejores condiciones laborales y que hoy se conmemora en todo el mundo.</p>
      

      <div className="row">
         <div className="col">
            <Acordeon/>
         </div>
         <div className="col p-5">
         <Carrusel imagen1={"./dia-trabajo-10.jpg"} imagen2={"./dia-trabajo-11.jpg"} imagen3={"./dia-trabajo-12.jpg"}/>

         </div>
      </div>
    </div>
 );
}
export default Historia;