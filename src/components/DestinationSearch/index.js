// Write your code here
import {Component} from 'react'
import DestinationItem from '../DestinationItem'
import './index.css'

class DestinationSearch extends Component {
  state = {
    searchInput: '',
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  getFilteredDestinations = () => {
    const {destinationsList} = this.props
    const {searchInput} = this.state

    return destinationsList.filter(each =>
      each.name.toLowerCase().includes(searchInput.toLowerCase()),
    )
  }

  render() {
    const {searchInput} = this.state
    const filteredDestinations = this.getFilteredDestinations()

    return (
      <div className="app-container">
        <h1 className="heading">Destination Search</h1>
        <div className="search-container">
          <input
            type="search"
            value={searchInput}
            className="search-input"
            onChange={this.onChangeSearchInput}
            placeholder="search"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
            alt="search icon"
            className="search-icon"
          />
        </div>
        <ul className="destination-list">
          {filteredDestinations.map(each => (
            <DestinationItem key={each.id} destinationDetails={each} />
          ))}
        </ul>
      </div>
    )
  }
}

export default DestinationSearch
