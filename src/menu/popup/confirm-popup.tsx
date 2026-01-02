import './confirm-popup.css'

type Props = {
  onCancel: () => void
  onConfirm: () => void
}

function ConfirmPopup({
  onCancel, onConfirm
}: Props){
    
    return (
        <div className="sheet-backdrop" onClick={onCancel}>
      <div
        className="sheet-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-handle" />

        <h3 className="popup-text">Save changes?</h3>
        <p className="popup-text">Your store information will be updated.</p>

        <div className="sheet-actions">
          <button className="button-reset" onClick={onCancel}>
            Cancel
          </button>
          <button className="button-save" onClick={onConfirm}>
            Yes, Save
          </button>
        </div>
      </div>
    </div>     
    )
}

export default ConfirmPopup
