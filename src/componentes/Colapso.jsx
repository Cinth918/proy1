function Colapso() {
    return (
        <div className="p-3">
            <div className="row">
                
                    <p>
                        <button className="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseWidthExample1" aria-expanded="false" aria-controls="collapseWidthExample1">
                            Educador
                        </button>
                    </p>

                    <div style={{ minHeight: "120px"}}>
                        <div className="collapse collapse-horizontal" id="collapseWidthExample1">
                            <div className="card card-body" style={{width: "500px"}}>
                                Los profesores cumplen un papel fundamental en la formación de la sociedad. A través de la enseñanza, transmiten conocimientos, valores y habilidades que permiten el desarrollo de nuevas generaciones y el progreso del país.
                            </div>
                        </div>
                    </div>
                

                
                    <p>
                        <button className="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseWidthExample2" aria-expanded="false" aria-controls="collapseWidthExample2">
                            Personal de salud
                        </button>
                    </p>
                    <div style={{ minHeight: "120px"}}>
                        <div className="collapse collapse-horizontal" id="collapseWidthExample2">
                            <div className="card card-body" style={{width: "500px"}}>
                                Las enfermeras y el personal de salud brindan atención y cuidado a las personas en hospitales y centros médicos. Su labor es esencial para proteger la vida, promover la salud y atender emergencias con dedicación y compromiso.
                            </div>
                        </div>
                    </div>
                

               
                    <p>
                        <button className="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseWidthExample3" aria-expanded="false" aria-controls="collapseWidthExample3">
                            trabajador gastronomico
                        </button>
                    </p>
                    <div style={{ minHeight: "120px"}}>
                        <div className="collapse collapse-horizontal" id="collapseWidthExample3">
                            <div className="card card-body" style={{width: "500px"}}>
                                Los cocineros y trabajadores del área gastronómica preparan alimentos que forman parte de la vida diaria de las personas. Su creatividad y esfuerzo contribuyen tanto a la cultura culinaria como a la economía del país.
                            </div>
                        </div>
                    </div>
                
            </div>
        </div>
    );

}
export default Colapso;