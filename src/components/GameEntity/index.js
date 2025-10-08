import {EntityButton, ButtonImage} from './styledComponents'

const GameEntity = props => {
  const {id, imageUrl, onClickEntity, altText} = props

  const onClickButton = () => {
    onClickEntity(id)
  }

  return (
    <EntityButton
      data-testid={id ? `${id.toLowerCase()}Button` : ''}
      onClick={onClickButton}
    >
      <ButtonImage alt={altText || ''} src={imageUrl} />
    </EntityButton>
  )
}

export default GameEntity
