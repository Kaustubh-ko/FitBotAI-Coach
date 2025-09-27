const fetch = require('node-fetch')

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send({ error: 'Only POST' })
  const { message, user_id } = req.body || {}
  if (!message) return res.status(400).send({ error: 'No message' })

  try {
    const hfResponse = await fetch('https://api-inference.huggingface.co/models/google/flan-t5-small', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: message, options: { wait_for_model: true } })
    })

    const hfJson = await hfResponse.json()
    let output = ''
    if (Array.isArray(hfJson) && hfJson[0]?.generated_text) output = hfJson[0].generated_text
    else if (hfJson.generated_text) output = hfJson.generated_text
    else if (typeof hfJson === 'string') output = hfJson
    else output = JSON.stringify(hfJson).slice(0, 1000)

    res.json({ output })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
}
