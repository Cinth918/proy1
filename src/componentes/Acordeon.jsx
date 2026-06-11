function Acordeon({titulo, descripcion}){
    return(
        <div>
            <div className="accordion p-3" id="accordionExample">
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            Origen del Día del Trabajador
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            El Día del Trabajador tiene su origen en las luchas obreras de finales del siglo XIX, cuando los trabajadores exigían mejores condiciones laborales, especialmente la jornada de 8 horas. Esta lucha se intensificó en Estados Unidos y dio paso a importantes movilizaciones.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            La Revuelta de Haymarket (1886)
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            Uno de los hechos más importantes ocurrió en Chicago en 1886, durante la Revuelta de Haymarket. Miles de trabajadores protestaron por la jornada laboral de 8 horas, lo que terminó en enfrentamientos y marcó un antes y un después en la historia del movimiento obrero.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            Declaración del 1 de Mayo
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            En 1889, durante el Congreso de la Segunda Internacional en París, se decidió declarar el 1 de mayo como el Día Internacional de los Trabajadores en homenaje a los mártires de Chicago y a la lucha obrera mundial.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                           Expansión mundial
                        </button>
                    </h2>
                    <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                            Con el tiempo, el 1 de mayo se convirtió en una fecha conmemorativa en muchos países del mundo. Se realizan marchas, actos y actividades para recordar la importancia de los derechos laborales y las conquistas de los trabajadores.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                            Día del Trabajador en Bolivia
                        </button>
                    </h2>
                    <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                             En Bolivia, el 1 de mayo es un feriado nacional donde se reconoce el esfuerzo de los trabajadores. Es una fecha importante para reflexionar sobre los derechos laborales y la importancia del trabajo digno en el desarrollo del país.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Acordeon;