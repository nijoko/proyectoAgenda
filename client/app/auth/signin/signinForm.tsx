'use-client'
import React from 'react'

const SigninForm = () => {
    return (
        <div>
          <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Iniciar Sesión</h2>
          <form className="flex flex-col gap-4" >
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              required
              className="Input-primary"
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              required
              className="Input-primary"
            />
            <button
              type="submit"
              className={`bg-blue-600 text-white font-semibold py-3 rounded-lg transition `}
            >
              Ingresar
            </button>
          </form>
        </div>
    )
}

export default SigninForm;