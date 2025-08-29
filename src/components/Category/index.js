import './index.css'

const Category = props => {
  const {name, id, filterTheItems, isActive} = props
  const filterItems = () => {
    filterTheItems(id)
  }
  return (
    <li className={`listElement1 ${isActive ? 'active-tab' : ''}`}>
      <button type="button" className="eachCategory" onClick={filterItems}>
        {name}
      </button>
    </li>
  )
}

export default Category
