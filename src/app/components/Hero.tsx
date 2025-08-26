import "./Hero.css"
export default function Hero(){
    return(
        <section className="hero-section">
            <div className="hero-text">
                <h1 className="hero-title">BEM VINDE ao</h1>
                <h2 className="hero-subtitle">Ariovaldo's Cakes</h2>
                <h2 className="hero-phrase">
                     Nada como um docinho 
                caseiro e suculento para adoçar a vida!
                </h2>
                <p className="hero-description">
                    Nossos bolos de pote são feitos com ingredientes
                        especiais, muito labubu e aquele sabor de boobie goods que
                        consquista a cada colherada.
                </p>
            </div>
            <div className="hero-image">
                <img src="bolo.png" alt="bolo/torta"></img>
            </div>
        </section>
    );
}