// lib/email.ts

import nodemailer from 'nodemailer'

interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail({ to, subject, html, text }: EmailOptions) {
  // For demo: use Gmail SMTP
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  // For production: use Resend (recommended)
  // const transporter = nodemailer.createTransport({
  //   host: 'smtp.resend.com',
  //   port: 587,
  //   secure: false,
  //   auth: {
  //     user: 'resend',
  //     pass: process.env.RESEND_API_KEY,
  //   },
  // })

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject,
    text,
    html,
  }

  try {
    const info = await transporter.sendMail(mailOptions)
    console.log('Email sent:', info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Email error:', error)
    return { success: false, error }
  }
}

// Pre-configured email templates
export async function sendOrderConfirmation(
  to: string,
  order: any,
  cafeName: string
) {
  const itemsHtml = order.items
    .map(
      (item: any) => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.name}</td>
      <td style="padding: 8px; border-bottom: 1px solid #eee;">x${item.quantity}</td>
      <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">
        ${new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(
          item.price * item.quantity
        )}
      </td>
    </tr>
  `
    )
    .join('')

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: #5D4037; color: white; padding: 20px; text-align: center;">
        <h1 style="margin: 0;">${cafeName}</h1>
        <p style="margin: 0; font-size: 14px;">Order Confirmation</p>
      </div>
      
      <div style="padding: 20px; background: #f9f9f9;">
        <h2 style="color: #5D4037;">Thank you for your order!</h2>
        <p style="color: #666;">Order ID: ${order.id.slice(0, 8)}...</p>
        
        <table style="width: 100%; margin: 20px 0; background: white; border-collapse: collapse;">
          <thead>
            <tr style="background: #EFEBE9;">
              <th style="padding: 12px; text-align: left;">Item</th>
              <th style="padding: 12px; text-align: left;">Qty</th>
              <th style="padding: 12px; text-align: right;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
          <tfoot>
            <tr style="font-weight: bold; background: #EFEBE9;">
              <td colspan="2" style="padding: 12px;">Total</td>
              <td style="padding: 12px; text-align: right;">
                ${new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(
                  order.total
                )}
              </td>
            </tr>
          </tfoot>
        </table>

        <div style="background: #EFEBE9; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3 style="margin: 0 0 10px 0; color: #5D4037;">Order Details</h3>
          <p style="margin: 0; font-size: 14px; color: #666;">
            <strong>Pickup:</strong> ${order.order_type === 'pickup' ? 'Yes' : `Table ${order.table_number}`}
          </p>
          <p style="margin: 5px 0 0 0; font-size: 14px; color: #666;">
            <strong>Phone:</strong> ${order.customer_phone}
          </p>
        </div>

        <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">
          Questions? Reply to this email or contact us at ${process.env.EMAIL_HOLA}
        </p>
      </div>
    </div>
  `

  return sendEmail({
    to,
    subject: `Order Confirmation - ${cafeName}`,
    html,
  })
}

export async function sendContactEmail(
  name: string,
  fromEmail: string,
  message: string
) {
  const html = `
    <div style="font-family: Arial, sans-serif;">
      <h2 style="color: #5D4037;">New Contact Message</h2>
      <p><strong>From:</strong> ${name} (${fromEmail})</p>
      <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;">
        <p style="white-space: pre-wrap;">${message}</p>
      </div>
      <hr>
      <p style="color: #999; font-size: 12px;">
        This message was sent from the contact form on cafemosaico.es
      </p>
    </div>
  `

  return sendEmail({
    to: process.env.EMAIL_HOLA!,
    subject: 'New Contact from Website',
    html,
  })
}