import './index.css'

const ImageItem = props => {
  const {item, validateTheImage} = props
  const {id} = item
  const validateImage = () => {
    validateTheImage(id)
  }
  return (
    <li className="listElement2">
      <button type="button" className="thumbnailButton" onClick={validateImage}>
        <img src={item.thumbnailUrl} alt="thumbnail" />
      </button>
    </li>
  )
}

export default ImageItem
