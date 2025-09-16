function Card(props){
    return(
        <div className="card" style={{border:"2px solid black", padding:"2px"}}>
            <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTGL_HTAcxPJOu9XEQPniCOMwqsl3ohgF2CXEK51ZJNULfmIIcbbqkNqBkh_zVzjvqpC9NrIKBM2Hqmvi2Lg6s2EGt7jIthuY3z22nFYUhRHwXWsW1glKaX" style={{height:"200px", width:"120px"}}/>
             <div style={{textAlign:"center"}}>
                <h2>{props.cloth}</h2>
                <h2>{props.offer}</h2>
                <h2>Shop Now</h2>
                <h2>Price {props.price}</h2>
             </div>
        </div>
    )
}

export default Card;