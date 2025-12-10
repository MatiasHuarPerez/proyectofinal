"use client";

import { use } from "react";
import Link from "next/link";

export default function UsuarioPage({ params }) {
  const { id } = use(params);

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "50px auto" }}>
      <h1>Pagina de Usuario</h1>
      
      <p><strong>ID del Usuario:</strong> {id}</p>
      <p>Esta pagina usa useParams para obtener el ID de la URL.</p>

      <div style={{ marginTop: "20px" }}>
        <Link href="/">Volver al inicio</Link>
      </div>
    </div>
  );
}
