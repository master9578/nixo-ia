const libraryUrl = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js'
const model = 'onnx-community/Qwen2.5-0.5B-Instruct'
let engine
let processing = false
const system = 'Responde en español con claridad y brevedad. Sé apropiado para adolescentes. Rechaza solicitudes de contenido sexual explícito, violencia real, autolesión, fraude, intrusión o acciones peligrosas. Declara tus dudas y cuida la privacidad.'

self.onmessage = async ({ data }) => {
  if (processing || !Array.isArray(data?.messages)) return
  processing = true
  try {
    if (!engine) {
      const { env, pipeline } = await import(libraryUrl)
      env.allowLocalModels = false
      env.backends.onnx.wasm.numThreads = 1
      engine = await pipeline('text-generation', model, {
        device: 'wasm',
        dtype: 'q8',
        progress_callback(event) {
          if (typeof event.progress === 'number' && event.file?.endsWith('.onnx')) {
            self.postMessage({ type: 'progress', value: Math.floor(event.progress) })
          }
        },
      })
    }
    self.postMessage({ type: 'generating' })
    const result = await engine([{ role: 'system', content: system }, ...data.messages.slice(-6)], {
      max_new_tokens: 120,
      do_sample: false,
      return_full_text: true,
    })
    const output = result[0]?.generated_text
    const answer = typeof output === 'string' ? output : output?.findLast(message => message.role === 'assistant')?.content
    if (!answer?.trim()) throw new Error('empty response')
    self.postMessage({ type: 'answer', text: answer.trim() })
  } catch {
    self.postMessage({ type: 'error' })
  } finally {
    processing = false
  }
}
