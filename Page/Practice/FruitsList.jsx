import React from 'react'

function FruitsList() {
    let fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']    
  return (
    <div>


    <ul>
         
            {fruits.map((fruit) => (
 <li >{fruit}</li>
            ))}
    </ul>
    </div>
  )
}

export default FruitsList
