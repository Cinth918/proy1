import Targeta from "../../componentes/Targeta";
import Carrusel from "../../componentes/Carrusel";
function Bienvenida() {
    return (
        <div>
            <div className="row  p-3">
                <div className="col">
                    <Carrusel imagen1={"./dia-trabajo-4.jpg"} imagen2={"./dia-trabajo-5.jpg"} imagen3={"./dia-trabajo-6.jpg"}/>
                </div>
                <div className="col">
                    <h3 className="p-3">Bienvenidos al Día del Trabajador en Bolivia</h3>
                    <p>
                        

                        Cada 1 de mayo, Bolivia celebra el Día Internacional del Trabajador, una fecha dedicada a reconocer el esfuerzo, la dedicación y el aporte de millones de trabajadores que contribuyen al desarrollo del país. Desde los obreros de la construcción y los trabajadores de limpieza urbana hasta las mujeres de la industria textil y muchos otros sectores, su labor es fundamental para el crecimiento de nuestra sociedad.

                        En esta página rendimos homenaje a todos los trabajadores bolivianos, destacando su compromiso, sacrificio y valiosa contribución al bienestar de nuestras comunidades. ¡Feliz Día del Trabajador!


                    </p>
                </div>
            </div>
            <div className="row p-3">
                <div className="col">
                    <Targeta imagen={"./dia-trabajo-1.jpg"} titulo={"Trabajadores de la construccion"} descripcion={"Los trabajadores de la construcción contribuyen al desarrollo de nuestras ciudades mediante la creación de viviendas, edificios e infraestructura que benefician a toda la sociedad."}/>
                    
                </div>
                <div className="col">
                    <Targeta imagen={"./dia-trabajo-2.jpeg"} titulo={"Mujeres de la Industria Textil"} descripcion={"Las trabajadoras del sector textil contribuyen con su creatividad, dedicación y experiencia a la elaboración de prendas que forman parte de la identidad cultural y económica del país."}/>
                </div>

                <div className="col">
                    <Targeta imagen={"./dia-trabajo-3.jpg"} titulo={"Guardianes de la Limpieza Urbana"} descripcion={"Los trabajadores de limpieza urbana realizan una labor esencial para mantener nuestras calles y espacios públicos limpios, promoviendo la salud y el bienestar de toda la comunidad."}/>
                </div>
            </div>
        </div>
    );
}
export default Bienvenida;