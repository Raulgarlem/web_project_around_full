interface InfoTooltipProps {
  isOpen: boolean;
  isSuccess: boolean;
  message: string;
  onClose: () => void;
}

function InfoTooltip({
  isOpen,
  isSuccess,
  message,
  onClose,
}: InfoTooltipProps): React.JSX.Element {
  return (
    <div
      className={`popup info-tooltip ${isOpen ? 'popup_is-opened' : ''}`}
      role='dialog'
      aria-modal='true'
      aria-hidden={!isOpen}
      aria-label={isSuccess ? 'Operación exitosa' : 'Ocurrió un error'}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className='popup__content info-tooltip__content'>
        <button
          className='popup__close'
          type='button'
          aria-label='Cerrar'
          onClick={onClose}
        />
        <div
          className={`info-tooltip__icon info-tooltip__icon_type_${
            isSuccess ? 'success' : 'error'
          }`}
          aria-hidden='true'
        >
          {isSuccess ? '✓' : '×'}
        </div>
        <p className='info-tooltip__message'>{message}</p>
      </div>
    </div>
  );
}

export default InfoTooltip;
