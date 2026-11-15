import Icon from '../Icon'
import { FORMATS, formatFileSize, getTypeLabel } from '../../utils/helpers'

// Step 2: see the image info, choose the output format and quality.
function ConfigureStep({
  file,
  previewUrl,
  dimensions,
  format,
  onFormatChange,
  quality,
  onQualityChange,
  onBack,
  onConvert,
}) {
  const selected = FORMATS.find((item) => item.id === format)
  const isSameFormat = getTypeLabel(file.type) === format

  return (
    <div>
      <h2 className="step-title">Configure your conversion</h2>
      <p className="step-subtitle">Pick the output format and adjust the quality.</p>

      <div className="configure-grid">
        {/* Left: selected image information */}
        <aside className="summary-card">
          <div className="summary-thumb">
            <img src={previewUrl} alt="Selected image" />
          </div>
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
        </aside>

        {/* Right: options */}
        <div className="configure-options">
          <h3 className="option-title">Output format</h3>
          <div className="format-grid" role="radiogroup" aria-label="Output format">
            {FORMATS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={format === item.id}
                className={format === item.id ? 'format-card selected' : 'format-card'}
                onClick={() => onFormatChange(item.id)}
              >
                <strong>{item.id}</strong>
                <span>{item.description}</span>
              </button>
            ))}
          </div>

          {isSameFormat && (
            <p className="hint">
              Your image is already a {format}. You can still convert it, for example
              to change its quality.
            </p>
          )}

          <div className="quality-header">
            <h3 className="option-title">Quality</h3>
            <span className="quality-value">
              {selected.supportsQuality ? `${quality}%` : 'Lossless'}
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={quality}
            disabled={!selected.supportsQuality}
            onChange={(event) => onQualityChange(Number(event.target.value))}
            className="quality-slider"
            aria-label="Image quality"
          />
          <p className="hint">
            {selected.supportsQuality
              ? 'Lower quality gives a smaller file. Higher quality keeps more detail.'
              : 'PNG is lossless, so the quality setting does not apply.'}
          </p>

          <div className="step-actions between">
            <button type="button" className="btn btn-secondary" onClick={onBack}>
              <Icon name="arrowLeft" size={18} />
              Back
            </button>
            <button type="button" className="btn btn-primary" onClick={onConvert}>
              Convert Image
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfigureStep