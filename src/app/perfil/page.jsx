"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PerfilPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const obtenerPerfil = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const respuesta = await fetch("/api/usuarios/perfil", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {
          setError(datos.mensaje);
          if (respuesta.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("usuario");
            router.push("/login");
          }
          return;
        }

        setUsuario(datos.usuario);
      } catch {
        setError("Error de conexion");
      } finally {
        setCargando(false);
      }
    };

    obtenerPerfil();
  }, [router]);

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    router.push("/");
  };

  if (cargando) {
    return <div style={{ padding: "20px" }}>Cargando...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "20px" }}>
        <p style={{ color: "red" }}>{error}</p>
        <Link href="/login">Ir al login</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "50px auto" }}>
      <h1>Mi Perfil</h1>

      {usuario && (
        <div>
          <p><strong>Nombre:</strong> {usuario.nombre}</p>
          <p><strong>Email:</strong> {usuario.email}</p>
          <p><strong>Miembro desde:</strong> {new Date(usuario.createdAt).toLocaleDateString("es-ES")}</p>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <Link href={`/usuario/${usuario?.id}`}>
          <button style={{ width: "100%", padding: "10px", marginBottom: "10px", backgroundColor: "blue", color: "white", border: "none", cursor: "pointer" }}>
            Ver pagina publica
          </button>
        </Link>
        <button onClick={cerrarSesion} style={{ width: "100%", padding: "10px", marginBottom: "10px", backgroundColor: "red", color: "white", border: "none", cursor: "pointer" }}>
          Cerrar Sesion
        </button>
        <Link href="/">Volver al inicio</Link>
      </div>
    </div>
  );
}
