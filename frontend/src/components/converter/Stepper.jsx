import Icon from '../Icon'

const STEPS = ['Upload', 'Configure', 'Result']

// Shows "1 Upload → 2 Configure → 3 Result" with the current step highlighted.
function Stepper({ currentStep }) {
  return (
    <ol className="stepper">
      {STEPS.map((label, index) => {
        const number = index + 1
        let state = ''
        if (number < currentStep) state = 'done'
        else if (number === currentStep) state = 'active'

        return (
          <li key={label} className={`stepper-item ${state}`}>
            <span className="stepper-circle">
              {state === 'done' ? <Icon name="check" size={16} /> : number}
            </span>
            <span className="stepper-label">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default Stepper