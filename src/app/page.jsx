"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [estaAutenticado, setEstaAutenticado] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setEstaAutenticado(!!token);
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setEstaAutenticado(false);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "50px auto" }}>
      <h1>Sistema de Autenticacion</h1>
      <p>Bienvenido al sistema</p>

      <div style={{ marginTop: "20px" }}>
        {estaAutenticado ? (
          <>
            <Link href="/perfil">
              <button style={{ width: "100%", padding: "10px", marginBottom: "10px", backgroundColor: "blue", color: "white", border: "none", cursor: "pointer" }}>
                Ver Mi Perfil
              </button>
            </Link>
            <button onClick={cerrarSesion} style={{ width: "100%", padding: "10px", backgroundColor: "red", color: "white", border: "none", cursor: "pointer" }}>
              Cerrar Sesion
            </button>
          </>
        ) : (
          <>
            <Link href="/login">
              <button style={{ width: "100%", padding: "10px", marginBottom: "10px", backgroundColor: "blue", color: "white", border: "none", cursor: "pointer" }}>
                Iniciar Sesion
              </button>
            </Link>
            <Link href="/registro">
              <button style={{ width: "100%", padding: "10px", backgroundColor: "green", color: "white", border: "none", cursor: "pointer" }}>
                Registrarse
              </button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
