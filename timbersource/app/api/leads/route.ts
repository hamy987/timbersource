import { NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { Resend } from 'resend'
import { z } from 'zod'

function getResend() {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('RESEND_API_KEY is not set')
  return new Resend(key)
}

const leadSchema = z.object({
  supplierId:      z.string().uuid(),
  supplierEmail:   z.string().email(),
  supplierName:    z.string(),
  senderName:      z.string().min(2),
  senderEmail:     z.string().email(),
  senderCompany:   z.string().optional(),
  senderPhone:     z.string().optional(),
  senderRole:      z.string().optional(),
  message:         z.string().min(10),
  projectName:     z.string().optional(),
  projectLocation: z.string().optional(),
  projectSqft:     z.number().optional(),
  desiredProducts: z.array(z.string()).optional(),
  targetDelivery:  z.string().optional(),
  budgetRange:     z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = leadSchema.parse(body)
    const supabase = createServerClient()

    // Insert lead
    const { error: insertError } = await supabase
      .from('leads')
      .insert({
        supplier_id:      data.supplierId,
        sender_name:      data.senderName,
        sender_email:     data.senderEmail,
        sender_company:   data.senderCompany,
        sender_phone:     data.senderPhone,
        sender_role:      data.senderRole,
        message:          data.message,
        project_name:     data.projectName,
        project_location: data.projectLocation,
        project_sqft:     data.projectSqft,
        desired_products: data.desiredProducts,
        target_delivery:  data.targetDelivery,
        budget_range:     data.budgetRange,
      })

    if (insertError) throw insertError

    // Send notification email to supplier
    await getResend().emails.send({
      from:    'TimberSource <leads@timbersource.example.com>',
      to:      data.supplierEmail,
      reply_to: data.senderEmail,
      subject: `New inquiry via TimberSource${data.projectName ? ` -- ${data.projectName}` : ''}`,
      html: buildEmailHtml(data),
    })

    // Send confirmation to sender
    await getResend().emails.send({
      from:    'TimberSource <hello@timbersource.example.com>',
      to:      data.senderEmail,
      subject: `Your inquiry to ${data.supplierName} was sent`,
      html: buildConfirmationHtml(data),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[leads API]', err)
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 })
  }
}

function buildEmailHtml(data: z.infer<typeof leadSchema>) {
  return `
    <!DOCTYPE html>
    <html>
    <body style="font-family: 'DM Sans', Arial, sans-serif; color: #1C1810; max-width: 600px; margin: 0 auto; padding: 32px 20px; background: #FAF7F2;">
      <div style="background: #2C6E2E; padding: 24px 28px; border-radius: 12px 12px 0 0;">
        <p style="color: white; font-size: 18px; font-weight: 600; margin: 0;">
          New inquiry from TimberSource
        </p>
      </div>
      <div style="background: white; padding: 28px; border: 1px solid #E8DDD0; border-top: 0; border-radius: 0 0 12px 12px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding-bottom: 16px;">
              <p style="margin:0; font-size: 14px; color: #7A6A58; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">From</p>
              <p style="margin: 4px 0 0; font-size: 16px; font-weight: 600;">${data.senderName}</p>
              <p style="margin: 2px 0 0; font-size: 14px; color: #7A6A58;">${data.senderEmail}</p>
              ${data.senderCompany ? `<p style="margin: 2px 0 0; font-size: 14px; color: #7A6A58;">${data.senderCompany}${data.senderRole ? ` &mdash; ${data.senderRole}` : ''}</p>` : ''}
              ${data.senderPhone ? `<p style="margin: 2px 0 0; font-size: 14px; color: #7A6A58;">${data.senderPhone}</p>` : ''}
            </td>
          </tr>
          ${data.projectName ? `
          <tr>
            <td style="padding-bottom: 16px; border-top: 1px solid #F0E8DC; padding-top: 16px;">
              <p style="margin:0; font-size: 14px; color: #7A6A58; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Project</p>
              <p style="margin: 4px 0 0; font-size: 15px; font-weight: 600;">${data.projectName}</p>
              ${data.projectLocation ? `<p style="margin:2px 0 0; font-size: 14px; color: #7A6A58;">${data.projectLocation}</p>` : ''}
              ${data.projectSqft ? `<p style="margin:2px 0 0; font-size: 14px; color: #7A6A58;">${data.projectSqft.toLocaleString()} SF</p>` : ''}
              ${data.targetDelivery ? `<p style="margin:2px 0 0; font-size: 14px; color: #7A6A58;">Target delivery: ${data.targetDelivery}</p>` : ''}
              ${data.budgetRange ? `<p style="margin:2px 0 0; font-size: 14px; color: #7A6A58;">Budget: ${data.budgetRange}</p>` : ''}
            </td>
          </tr>` : ''}
          ${data.desiredProducts && data.desiredProducts.length > 0 ? `
          <tr>
            <td style="padding-bottom: 16px; border-top: 1px solid #F0E8DC; padding-top: 16px;">
              <p style="margin:0; font-size: 14px; color: #7A6A58; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Products Needed</p>
              <p style="margin: 4px 0 0; font-size: 14px;">${data.desiredProducts.join(', ')}</p>
            </td>
          </tr>` : ''}
          <tr>
            <td style="padding-top: 16px; border-top: 1px solid #F0E8DC;">
              <p style="margin:0; font-size: 14px; color: #7A6A58; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
              <p style="margin: 8px 0 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${data.message}</p>
            </td>
          </tr>
        </table>
        <p style="margin: 24px 0 0; font-size: 12px; color: #A8937E; text-align: center;">
          Sent via <a href="https://timbersource.example.com" style="color: #2C6E2E;">TimberSource</a> &mdash; reply directly to this email to respond.
        </p>
      </div>
    </body>
    </html>
  `
}

function buildConfirmationHtml(data: z.infer<typeof leadSchema>) {
  return `
    <!DOCTYPE html>
    <html>
    <body style="font-family: Arial, sans-serif; color: #1C1810; max-width: 600px; margin: 0 auto; padding: 32px 20px;">
      <div style="background: #2C6E2E; padding: 24px 28px; border-radius: 12px 12px 0 0;">
        <p style="color: white; font-size: 18px; font-weight: 600; margin: 0;">Your inquiry was sent</p>
      </div>
      <div style="background: white; padding: 28px; border: 1px solid #E8DDD0; border-radius: 0 0 12px 12px;">
        <p>Hi ${data.senderName},</p>
        <p>Your inquiry to <strong>${data.supplierName}</strong> has been sent. They'll be in touch directly via email.</p>
        <p style="font-size: 12px; color: #A8937E; margin-top: 32px;">
          This is a confirmation from <a href="https://timbersource.example.com" style="color: #2C6E2E;">TimberSource</a>.
        </p>
      </div>
    </body>
    </html>
  `
}
