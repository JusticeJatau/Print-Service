import nodemailer from 'nodemailer'
export const sendOrderEmail = async (order, subject, message) => {
  if (!process.env.SMTP_HOST || !order.customerInfo.email) return
  const transport = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_SECURE === 'true', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } })
  await transport.sendMail({ from: process.env.EMAIL_FROM, to: order.customerInfo.email, subject, text: `${message}\n\nOrder ID: ${order.orderId}\nTracking code: ${order.trackingCode}` })
}
