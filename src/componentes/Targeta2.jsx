
function Targeta2({imagen, titulo, descripcion}) {
    return (
        <div>
            <div className="card" style={{ width: "10rem" }}>
                <img src={imagen} className="card-img-top" alt="imagen1" />
                <div className="card-body">
                    <h5 className="card-title">{titulo}</h5>
                    <p className="card-text">{descripcion}</p>
                </div>
            </div>

        </div>
    );
}
export default Targeta2;