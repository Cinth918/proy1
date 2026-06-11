import Acordeon from "../../componentes/Acordeon";
import Carrusel from "../../componentes/Carrusel";

function Feriado() {
    return (
        <div className="carruselFeriado">
            <p className="p-3">En Bolivia, el 1 de mayo es un feriado nacional en el que se reconoce el esfuerzo de los trabajadores y se reflexiona sobre la importancia del trabajo digno y los derechos laborales.</p>
           <div className="row">
            <div className="col">
                 <Carrusel imagen1={"./dia-trabajo-7.jpg"} imagen2={"./dia-trabajo-8.jpg"} imagen3={"./dia-trabajo-9.jpg"}/>
            </div>
            <div className="col">
                <Acordeon/>
            </div>
           </div>

            
        </div>
    );
}
export default Feriado;