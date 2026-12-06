module.exports = function health(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD')
    return response.status(405).json({ ok: false })
  }
  return response.status(200).json({ ok: true, edition: 'web', inference: 'browser' })
}
