import React, { useState, useEffect } from "react";

const Formulario = () => {

    const [formData, setFormData] = useState({
        nombre: "",
        correo: "",
        celular: "",
        mensaje: ""
    })

    const [messages, setMessages] = useState("");
    const [isError, setIsError] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({ ...prevData, [name]: value }))



    }
    const handleSubmit = (e) => {
        e.preventDefault();

        let isValid = true;
        let messages = [];

        //validacion del nombre
        if (formData.nombre.trim() === '') {
            isValid = false;
            messages.push("El Nombre Completo es Obligatorio");

        }
        //validacion del correo
        const regexEmail = /^[\w.-]+@[\w.-]+\.\w+$/;

        if (!regexEmail.test(formData.correo.trim())) {
            isValid = false;
            messages.push("El correo Completo es Obligatorio");

        }

        //validacion del correo

        const regexTelefono = /^[0-9]{9}$/;

        if (!regexTelefono.test(formData.celular.trim())) {
            isValid = false;
            messages.push("El Celular Completo es Obligatorio");

        }
        //validacion del Mensaje
        if (formData.mensaje.trim() === '') {
            isValid = false;
            messages.push("El Mensaje es Obligatorio");

        }

        //configuracion de los Mensajes
        if (!isValid) {
            setIsError(true)
            setMessages(messages.join('\n'));

        } else {
            setIsError(false)
            setMessages('! Formulario Enviado con Exito');
            setFormData({
                nombre: "",
                correo: "",
                celular: "",
                mensaje: ""

            });

        }
    };

    useEffect(() => {
    if (messages) {
      const timer = setTimeout(() => {
        setMessages("");
      }, 2000);

      // Limpieza para evitar acumulación de timers
      return () => clearTimeout(timer);
    }
  }, [messages]);

    return (
        <>
            <section className="seccion-formulario flexible contenedor">
                <form className="seccion-formulario-prioncipal" onSubmit={handleSubmit}>
                    <fieldset className="formulario">
                        <legend>contacto</legend>

                        <div className="input-text">
                            <label htmlFor="nombre">Nombre</label>
                            <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
                        </div>
                        <div className="input-text">
                            <label htmlFor="correo">Correo</label>
                            <input type="email" id="correo" name="correo" value={formData.correo} onChange={handleChange} required />
                        </div>
                        <div className="input-text">
                            <label htmlFor="celular">Telefono</label>
                            <input type="tel" id="celular" name="celular" value={formData.celular} onChange={handleChange} required />
                        </div>
                        <div className="input-text">
                            <label htmlFor="mensaje">Mensaje</label>
                            <textarea name="mensaje" id="mensaje" value={formData.mensaje} onChange={handleChange} required></textarea>

                        </div>

                        <div className="boton bot">
                            <input type="submit" value="Enviar" />
                        </div>


                    </fieldset>
                </form>

            </section>
            {messages && (
                <p className={isError ? "error" : "success"}>
                    {messages}
                </p>
            )}

        </>
    )

};

export default Formulario;