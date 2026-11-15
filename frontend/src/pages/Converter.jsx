import { useState, useEffect } from 'react'
import Stepper from '../components/converter/Stepper'
import UploadStep from '../components/converter/UploadStep'
import ConfigureStep from '../components/converter/ConfigureStep'
import ResultStep from '../components/converter/ResultStep'
import { convertImage } from '../services/api'
import { FORMATS, getBaseName, validateImage } from '../utils/helpers'
import './Converter.css'

function Converter() {
  // Which step is showing: 1 = Upload, 2 = Configure, 3 = Result
  const [step, setStep] = useState(1)

  // Step 1 data
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [dimensions, setDimensions] = useState(null)
  const [uploadError, setUploadError] = useState('')

  // Step 2 data
  const [format, setFormat] = useState('JPG')
  const [quality, setQuality] = useState(85)

  // Step 3 data
  const [status, setStatus] = useState('idle') // idle | converting | done | error
  const [result, setResult] = useState(null) // { url, name, size }
  const [convertError, setConvertError] = useState('')

  // Free the memory used by temporary URLs when they change.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  useEffect(() => {
    return () => {
      if (result) URL.revokeObjectURL(result.url)
    }
  }, [result])

  // Read the image's width and height once the preview is ready.
  useEffect(() => {
    if (!previewUrl) return
    const image = new Image()
    image.onload = () =>
      setDimensions({ width: image.naturalWidth, height: image.naturalHeight })
    image.src = previewUrl
  }, [previewUrl])

  // ----- Handlers -----
  function handleSelect(selected) {
    const problem = validateImage(selected)
    if (problem) {
      setUploadError(problem)
      return
    }
    setUploadError('')
    setDimensions(null)
    setResult(null)
    setStatus('idle')
    setFile(selected)
    setPreviewUrl(URL.createObjectURL(selected))
  }

  async function handleConvert() {
    const selectedFormat = FORMATS.find((item) => item.id === format)

    setStep(3)
    setStatus('converting')
    setConvertError('')
    setResult(null)

    try {
      const blob = await convertImage(file, {
        format: selectedFormat.extension,
        quality,
      })
      setResult({
        url: URL.createObjectURL(blob),
        name: `${getBaseName(file.name)}.${selectedFormat.extension}`,
        size: blob.size,
      })
      setStatus('done')
    } catch (error) {
      setConvertError(error.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  function handleReset() {
    setStep(1)
    setFile(null)
    setPreviewUrl('')
    setDimensions(null)
    setUploadError('')
    setResult(null)
    setStatus('idle')
    setConvertError('')
  }

  function handleTryAgain() {
    setStatus('idle')
    setStep(2)
  }

  return (
    <section className="converter-page">
      <div className="container">
        <div className="page-header">
          <h1>Image Converter</h1>
          <p>Convert your image in three simple steps.</p>
        </div>

        <div className="workspace">
          <Stepper currentStep={step} />

          {/* key={step} replays the fade-in animation on every step change */}
          <div className="step-panel" key={step}>
            {step === 1 && (
              <UploadStep
                file={file}
                previewUrl={previewUrl}
                dimensions={dimensions}
                error={uploadError}
                onSelect={handleSelect}
                onContinue={() => setStep(2)}
              />
            )}

            {step === 2 && file && (
              <ConfigureStep
                file={file}
                previewUrl={previewUrl}
                dimensions={dimensions}
                format={format}
                onFormatChange={setFormat}
                quality={quality}
                onQualityChange={setQuality}
                onBack={() => setStep(1)}
                onConvert={handleConvert}
              />
            )}

            {step === 3 && file && (
              <ResultStep
                status={status}
                file={file}
                result={result}
                format={format}
                error={convertError}
                onTryAgain={handleTryAgain}
                onReset={handleReset}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Converter