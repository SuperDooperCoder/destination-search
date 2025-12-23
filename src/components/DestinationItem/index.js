// Write your code here

import './index.css'

const DestinationItem = props => {
  const {destinationDetails} = props
  const {name, imgUrl} = destinationDetails
  return (
    <li className="list-item">
      <div className="image-box">
        <img src={imgUrl} alt={name} className="image" />
        <p className="image-name">{name}</p>
      </div>
    </li>
  )
}

export default DestinationItem
