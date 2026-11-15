import Icon from '../Icon'
import { formatFileSize, getTypeLabel } from '../../utils/helpers'

// Step 3: shows progress, then the success screen (or an error).
function ResultStep({ status, file, result, format, error, onTryAgain, onReset }) {
  // ----- Converting -----
  if (status === 'converting') {
    return (
      <div className="result-center">
        <div className="loader" />
        <h2 className="step-title">Converting your image...</h2>
        <p className="step-subtitle">
          Turning <strong>{file.name}</strong> into {format}. This only takes a moment.
        </p>
        <div className="progress">
          <span />
        </div>
      </div>
    )
  }

  // ----- Error -----
  if (status === 'error') {
    return (
      <div className="result-center">
        <h2 className="step-title">Something went wrong</h2>
        <div className="error-box" role="alert">
          <Icon name="alert" size={18} />
          <span>{error}</span>
        </div>
        <div className="step-actions center">
          <button type="button" className="btn btn-secondary" onClick={onReset}>
            Start over
          </button>
          <button type="button" className="btn btn-primary" onClick={onTryAgain}>
            Try again
          </button>
        </div>
      </div>
    )
  }

  // ----- Success -----
  const change = Math.round((1 - result.size / file.size) * 100)
  let changeText = 'Same size'
  if (change > 0) changeText = `${change}% smaller`
  if (change < 0) changeText = `${Math.abs(change)}% larger`

  return (
    <div className="result-center">
      <div className="success-icon">
        <Icon name="check" size={30} />
      </div>
      <h2 className="step-title">Conversion complete</h2>
      <p className="step-subtitle">Your image is ready to download.</p>

      <div className="compare-grid">
        <div className="compare-card">
          <span className="compare-label">Original</span>
          <strong title={file.name}>{file.name}</strong>
          <span>{getTypeLabel(file.type)} · {formatFileSize(file.size)}</span>
        </div>

        <div className="compare-arrow">
          <Icon name="arrowRight" size={22} />
        </div>

        <div className="compare-card compare-card-new">
          <span className="compare-label">Converted</span>
          <strong title={result.name}>{result.name}</strong>
          <span>{format} · {formatFileSize(result.size)}</span>
        </div>
      </div>

      <span className="badge">{changeText}</span>

      <div className="step-actions center">
        <a href={result.url} download={result.name} className="btn btn-primary btn-lg">
          <Icon name="download" size={18} />
          Download image
        </a>
        <button type="button" className="btn btn-secondary btn-lg" onClick={onReset}>
          <Icon name="refresh" size={18} />
          Convert another image
        </button>
      </div>
    </div>
  )
}

export default ResultStep