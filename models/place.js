class Place {
  constructor(title, imageUri, address, location) {
    this.id = Math.random() * 100
    this.title = title
    this.address = address
    this.imageUri = imageUri
    this.location = location // { lat: 4.9224, lng: 6.412 }
  }
}

export default Place
