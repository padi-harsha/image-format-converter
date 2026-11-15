import { useRef, useState } from 'react'
import Icon from '../Icon'
import {
  ACCEPTED_TYPES,
  MAX_SIZE_MB,
  formatFileSize,
  getTypeLabel,
} from '../../utils/helpers'

// Step 1: choose an image (drag and drop or browse), then see a preview.
function UploadStep({ file, previewUrl, dimensions, error, onSelect, onContinue }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  function openPicker() {
    inputRef.current.click()
  }

  function handleInputChange(event) {
    const selected = event.target.files[0]
    event.target.value = '' // lets the user pick the same file again
    if (selected) onSelect(selected)
  }

  function handleDragOver(event) {
    event.preventDefault()
    setIsDragging(true)
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragging(false)
    const dropped = event.dataTransfer.files[0]
    if (dropped) onSelect(dropped)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openPicker()
    }
  }

  return (
    <div>
      <h2 className="step-title">Upload your image</h2>
      <p className="step-subtitle">
        Choose the image you want to convert. Supported: JPG, PNG, WebP, GIF and BMP.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        className="hidden-input"
        onChange={handleInputChange}
      />

      {!file ? (
        <div
          className={isDragging ? 'dropzone dragging' : 'dropzone'}
          role="button"
          tabIndex={0}
          onClick={openPicker}
          onKeyDown={handleKeyDown}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <span className="dropzone-icon">
            <Icon name="upload" size={26} />
          </span>
          <span className="dropzone-title">
            {isDragging ? 'Drop your image here' : 'Drag and drop your image here'}
          </span>
          <span className="dropzone-or">or</span>
          <span className="btn btn-primary">Browse files</span>
          <span className="dropzone-hint">Maximum file size: {MAX_SIZE_MB} MB</span>
        </div>
      ) : (
        <div className="upload-preview">
          <div className="upload-preview-image">
            <img src={previewUrl} alt="Preview of the selected image" />
          </div>

          <div className="upload-preview-details">
            <h3 title={file.name}>{file.name}</h3>
            <ul className="meta-list">
              <li><span>Type</span><strong>{getTypeLabel(file.type)}</strong></li>
              <li><span>Size</span><strong>{formatFileSize(file.size)}</strong></li>
              <li>
                <span>Dimensions</span>
                <strong>
                  {dimensions ? `${dimensions.width} × ${dimensions.height} px` : '...'}
                </strong>
              </li>
            </ul>

            <div className="step-actions">
              <button type="button" className="btn btn-secondary" onClick={openPicker}>
                Choose different image
              </button>
              <button type="button" className="btn btn-primary" onClick={onContinue}>
                Continue
                <Icon name="arrowRight" size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="error-box" role="alert">
          <Icon name="alert" size={18} />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}

export default UploadStep