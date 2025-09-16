import React, { useState } from "react";
import reactDom from "react-dom/client";
import Card from "./component/Card";
import Header from "./component/Header";
import Footer from "./component/Footer";
import arr from "./utils/dummy"



function App(){

  let [A,SetA] = useState(arr);

  function sortArray(){
    A.sort((a,b)=>a.price-b.price);
    SetA([...A]);
  }

  function priceabove499(){
    const B = arr.filter((value)=>value.price>499);
    SetA(B);
  }
 return(
    <>
    <Header/>
    <button onClick={sortArray}>Sort by price</button>
    <button onClick={priceabove499}>Price Above 499</button>

   <div className="middle" style={{display:"flex", gap:"30px", flexWrap:"wrap"}}>
    {
        A.map((value,index)=> <Card key={index} cloth={value.cloth} offer={value.offer} price={value.price}/>)
    }
   </div>
   <Footer/>
 </>
 )
}


const root = reactDom.createRoot(document.getElementById('root'));

root.render(<App/>)