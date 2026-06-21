import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  const rawBody = await req.text()
  const signature = req.headers.get('x-signature')
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET

  if (!secret || !signature) {
    return NextResponse.json({ error: 'Missing secret or signature' }, { status: 400 })
  }

  // Verify webhook signature
  const hmac = crypto.createHmac('sha256', secret)
  const digest = Buffer.from(hmac.update(rawBody).digest('hex'), 'utf8')
  const signatureBuffer = Buffer.from(signature, 'utf8')

  if (!crypto.timingSafeEqual(digest, signatureBuffer)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const payload = JSON.parse(rawBody)
  const eventName = payload.meta?.event_name

  // TODO: lokalni gateway (AllSecure/Monri/WSPay) — add local payment processor here for RSD card payments

  switch (eventName) {
    case 'order_created':
      // TODO: Grant course access to buyer
      // payload.data.attributes.user_email — buyer's email
      // payload.data.attributes.first_order_item.product_name — which course
      console.log('New order:', payload.data?.attributes?.user_email)
      break
    case 'subscription_created':
      console.log('New subscription:', payload.data?.attributes?.user_email)
      break
    default:
      console.log('Unhandled event:', eventName)
  }

  return NextResponse.json({ received: true })
}
