import axios from 'axios'
const client = () => axios.create({ baseURL: 'https://api.paystack.co', headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' }, timeout: 20000 })
export const initializePaystack = async ({ email, amount, reference, orderId }) => {
  if (!process.env.PAYSTACK_SECRET_KEY) throw Object.assign(new Error('Paystack is not configured'), { statusCode: 503 })
  const { data } = await client().post('/transaction/initialize', { email, amount: amount * 100, reference, callback_url: `${process.env.FRONTEND_URL?.split(',')[0] || 'http://localhost:5173'}/payment/callback`, metadata: { orderId } })
  return data.data
}
export const verifyPaystack = async reference => (await client().get(`/transaction/verify/${encodeURIComponent(reference)}`)).data.data
