'use client'

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js'

interface Props {
  amountEur: number
  courseName: string
}

export default function PayPalButton({ amountEur, courseName }: Props) {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || 'test'

  return (
    <PayPalScriptProvider options={{ clientId, currency: 'EUR' }}>
      <PayPalButtons
        style={{ layout: 'horizontal', height: 40 }}
        createOrder={(_data, actions) => {
          return actions.order.create({
            intent: 'CAPTURE',
            purchase_units: [
              {
                amount: { value: amountEur.toString(), currency_code: 'EUR' },
                description: courseName,
              },
            ],
          })
        }}
        onApprove={async (_data, actions) => {
          if (actions.order) {
            await actions.order.capture()
            window.location.href = '/uspeh'
          }
        }}
        onError={(err) => console.error('PayPal error:', err)}
      />
    </PayPalScriptProvider>
  )
}
