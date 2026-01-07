import api from './api'

const paymentService = {
  getBalance: async () => {
    const response = await api.get('/wallet/balance')
    return response.data
  },

  buyCoins: async (amount) => {
    const response = await api.post('/wallet/buy-coins', { amount })
    return response.data
  },

  sendTip: async (userId, amount) => {
    const response = await api.post('/wallet/send-tip', { userId, amount })
    return response.data
  },
}

export default paymentService