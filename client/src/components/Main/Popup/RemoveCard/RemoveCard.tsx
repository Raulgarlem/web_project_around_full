import { useContext } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext';
import type { CardData } from '../../../../types/types.ts';

type RemoveCardProps = {
  card: CardData;
};

export default function RemoveCard(
  props: RemoveCardProps,
): React.JSX.Element {
  const { card } = props;
  const { handleConfirmCardDelete, isLoading } =
    useContext(CurrentUserContext);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    void handleConfirmCardDelete(card);
  }

  return (
    <form
      className='popup__form popup__form_type_confirmation'
      onSubmit={handleSubmit}
    >
      <button
        className='button popup__button popup__button_type_confirmation'
        type='submit'
        disabled={isLoading}
      >
        {isLoading ? 'Eliminando...' : 'Sí'}
      </button>
    </form>
  );
}
