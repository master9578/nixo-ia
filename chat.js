const form = document.getElementById('chat-form')
const field = form.elements.message
const send = form.querySelector('button')
const messages = document.getElementById('chat-history')
const status = document.getElementById('chat-status')
let worker
let context = []

function addMessage(role, text) {
  const node = document.createElement('p')
  const label = document.createElement('strong')
  label.textContent = role === 'user' ? 'Tú' : 'Nixo'
  node.append(label, document.createTextNode(text))
  messages.append(node)
  node.scrollIntoView({ block: 'nearest' })
}

function error() {
  status.textContent = 'Este navegador o dispositivo no pudo cargar el modelo. Puedes seguir creando páginas y juegos.'
  send.disabled = false
  worker?.terminate()
  worker = undefined
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const text = field.value.trim()
  if (!text || send.disabled) return
  addMessage('user', text)
  context = [...context, { role: 'user', content: text }].slice(-7)
  field.value = ''
  send.disabled = true
  status.textContent = worker ? 'Nixo está preparando tu respuesta…' : 'Cargando el modelo en tu dispositivo…'
  try {
    if (!worker) {
      worker = new Worker('chat-worker.js', { type: 'module' })
      worker.onerror = error
      worker.onmessage = ({ data }) => {
        if (data.type === 'progress') status.textContent = 'Descargando el modelo: ' + data.value + '%'
        if (data.type === 'generating') status.textContent = 'Nixo está escribiendo…'
        if (data.type === 'error') error()
        if (data.type === 'answer') {
          addMessage('assistant', data.text)
          context = [...context, { role: 'assistant', content: data.text }].slice(-6)
          status.textContent = ''
          send.disabled = false
        }
      }
    }
    worker.postMessage({ messages: context })
  } catch {
    error()
  }
})
