import React from "react";
import image1 from '../img/1.jpg';
import image2 from '../img/2.jpg';
import image3 from '../img/3.jpeg';
import image4 from '../img/4.jpg';
import image5 from '../img/5.jpg';
import image6 from '../img/6.jpg';
import ContenidoLateral from "./ContenidoLateral";

const ContenidoPrincipal = () => {

    return (
        <>
            <div className="contenedor_principal">
                <main>
                    <section className="contenido-principal">
                        <h2 className="contenido-titulo">galeria</h2>
                        <div className="galeria">
                            <div>
                                <img src={image1} alt="" />
                            </div>
                            <div>
                                <img src={image2} alt="" />
                            </div>
                            <div>
                                <img src={image3} alt="" />
                            </div>
                            <div>
                                <img src={image4} alt="" />
                            </div>
                            <div>
                                <img src={image5} alt="" />
                            </div>
                            <div>
                                <img src={image6} alt="" />
                            </div>






                        </div>

                    </section>
                    <section>
                        <h2>repaso de los eventos</h2>
                        <div className="contenido-principal-videos">
                            <div className="videos">
                                <iframe
                                    src="https://www.youtube.com/embed/biMEkDY5Yn0?si=iTJQpa8j_n37rL2P"
                                    title="YouTube video player" frameborder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                            </div>
                            <div className="videos">
                                <iframe
                                    src="https://www.youtube.com/embed/YFqBrgvSfHY?si=gE3LYKbo5RiW3Xeq"
                                    title="YouTube video player" frameborder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                            </div>
                            <div className="videos">
                                <iframe
                                    src="https://www.youtube.com/embed/eTyrI3JeYVM?si=VwwGFLxfnaqaDGva"
                                    title="YouTube video player" frameborder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                            </div>
                        </div>

                    </section>

                </main>

                <ContenidoLateral />
            </div>
        </>
    )
}

export default ContenidoPrincipal;