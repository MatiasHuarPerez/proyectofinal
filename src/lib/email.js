import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
  port: Number(process.env.EMAIL_PORT) || 587,
  auth: {
    user: process.env.EMAIL_USER || '',
    pass: process.env.EMAIL_PASS || '',
  },
});

export async function enviarEmailConfirmacion(email, nombre) {
  try {
    await transporter.sendMail({
      from: '"Sistema de Registro" <noreply@ejemplo.com>',
      to: email,
      subject: 'Confirmación de Registro',
      html: `
        <h1>¡Bienvenido ${nombre}!</h1>
        <p>Tu cuenta ha sido creada exitosamente.</p>
        <p>Gracias por registrarte en nuestro sistema.</p>
      `,
    });
    console.log('Email de confirmación enviado a:', email);
    return true;
  } catch (error) {
    console.log('Error enviando email (esto es normal si no hay servidor SMTP configurado):', error);
    return false;
  }
}
