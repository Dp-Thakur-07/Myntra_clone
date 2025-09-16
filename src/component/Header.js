function Header(){
    return(
        <div className="heading">
            <img className="images" src="https://play-lh.googleusercontent.com/wpnNPYIrdHC3Q_bcFXGpwoMvFvvvQnZJHmFKzumq5ZTRZKIzfxURAUGOMqhPhVxnggY" height="60px" width="60px"/>
            <div className="option">
              <button className="but">Men</button>
              <button className="but">Woman</button>
              <button className="but">Kids</button>
              <button className="but">Home and Living</button>
              <button className="but">Buety</button>
              <button className="but">Studio</button>
            </div>
            <input className="searchbar" placeholder="search for products brands and more"></input>
            <div className="profile">
              <button className="pro">Profile</button>
              <button className="pro">Wishlist</button>
              <button className="pro">Bag</button>
            </div>

        </div>


    )
}

export default Header;