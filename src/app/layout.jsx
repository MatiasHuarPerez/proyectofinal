import "./globals.css";

export const metadata = {
  title: "Sistema de Autenticacion",
  description: "Sistema de registro e inicio de sesion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}