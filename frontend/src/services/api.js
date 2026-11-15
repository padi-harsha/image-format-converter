// ---------------------------------------------------------------
// This is the ONLY file that talks to the backend.
// To connect Shivani's Spring Boot API:
//   1. Set USE_MOCK to false
//   2. Make sure API_URL matches her endpoint
//   3. Make sure the field names (file, format, quality) match her controller
// ---------------------------------------------------------------
import { FORMATS } from '../utils/helpers'

const USE_MOCK = true
const API_URL = '/api/convert'

// Main function used by the Converter page.
// format = 'jpg' | 'png' | 'webp', quality = 10 to 100
// Returns the converted image as a Blob.
export async function convertImage(file, { format, quality }) {
  if (USE_MOCK) {
    return mockConvert(file, format, quality)
  }
  return requestConversion(file, format, quality)
}

// ---------- Real request (used once the backend is ready) ----------
async function requestConversion(file, format, quality) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('format', format)
  formData.append('quality', String(quality))

  let response
  try {
    // Do not set Content-Type yourself. The browser sets it for FormData.
    response = await fetch(API_URL, { method: 'POST', body: formData })
  } catch {
    throw new Error('Cannot reach the server. Please check your connection and try again.')
  }

  if (!response.ok) {
    let message = 'Conversion failed. Please try again.'
    try {
      const data = await response.json()
      if (data.error) message = data.error
    } catch {
      // The error response was not JSON, so keep the default message.
    }
    throw new Error(message)
  }

  return await response.blob()
}

// ---------- Mock (demo only) ----------
// Waits a moment, then converts the image inside the browser
// so you can test the whole flow without a backend.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Could not read this image.'))
    image.src = url
  })
}

async function mockConvert(file, format, quality) {
  await wait(1800)

  const target = FORMATS.find((item) => item.extension === format)
  const url = URL.createObjectURL(file)

  try {
    const image = await loadImage(url)
    const canvas = document.createElement('canvas')
    canvas.width = image.naturalWidth
    canvas.height = image.naturalHeight
    const context = canvas.getContext('2d')

    // JPG has no transparency, so draw a white background first.
    if (target.mime === 'image/jpeg') {
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
    }
    context.drawImage(image, 0, 0)

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, target.mime, quality / 100)
    )

    if (!blob || blob.type !== target.mime) {
      throw new Error(`Your browser cannot create ${target.id} files in demo mode.`)
    }
    return blob
  } finally {
    URL.revokeObjectURL(url)
  }
}