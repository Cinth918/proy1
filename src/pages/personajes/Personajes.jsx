import Targeta2 from "../../componentes/Targeta2";
import Colapso from "../../componentes/Colapso";
function Personajes() {
    return (
        <div>
            <p className="p-3">Descubre a los distintos trabajadores que forman parte del desarrollo de Bolivia, desde oficios tradicionales hasta profesiones esenciales para el bienestar de la sociedad.</p>
            <div className="row">
                <div className="col">
                    <div className="row p-3">
                        <div className="col-4">
                            <Targeta2 imagen={"./dia-trabajo-1.jpg"} titulo={"Trabajadores de la construccion"} descripcion={"Los trabajadores de la construcción contribuyen al desarrollo de nuestras ciudades mediante la creación de viviendas, edificios e infraestructura que benefician a toda la sociedad."} style={{ width: "10rem" }} />

                        </div>
                        <div className="col-4">
                            <Targeta2 imagen={"./dia-trabajo-2.jpeg"} titulo={"Mujeres de la Industria Textil"} descripcion={"Las trabajadoras del sector textil contribuyen con su creatividad, dedicación y experiencia a la elaboración de prendas que forman parte de la identidad cultural y económica del país."} style={{ width: "18rem" }}/>
                        </div>

                        <div className="col-4">
                            <Targeta2 imagen={"./dia-trabajo-3.jpg"} titulo={"Guardianes de la Limpieza Urbana"} descripcion={"Los trabajadores de limpieza urbana realizan una labor esencial para mantener nuestras calles y espacios públicos limpios, promoviendo la salud y el bienestar de toda la comunidad."}style={{ width: "18rem" }} />
                        </div>
                    </div>
                </div>
                <div className="col">
                     <Colapso />
                </div>
            </div>



           
        </div>
    );
}
export default Personajes;