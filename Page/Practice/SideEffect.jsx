// import { useEffect, useState } from 'react'

// function SideEffiect() {

//     const [count , setCount] = useState(0);
//     useEffect(() => {
//         console.log('UseEffect without Dependancy Arry');
//     });
//   return (
//     <div style={{textAlign: "center "}}>
//       <h2>Count: { count} </h2>
//       <button onClick={() => setCount(count +1)}>Increment</button>
//     </div>
//   )
// }

// export default SideEffiect


// import { useEffect, useState } from 'react'

// function SideEffiect() {

//     const [count , setCount] = useState(0);
//     useEffect(() => {
//         console.log('UseEffect without Dependancy Arry');
//     }, []);
//   return (
//     <div style={{textAlign: "center "}}>
//       <h2>Count: { count} </h2>
//       <button onClick={() => setCount(count +1)}>Increment</button>
//     </div>
//   )
// }

// export default SideEffiect





// import { useEffect, useState } from 'react'

// function SideEffiect() {

//     const [count , setCount] = useState(0);
//     useEffect(() => {
//         console.log('UseEffect without Dependancy Arry');
//     });
//   return (
//     <div style={{textAlign: "center "}}>
//       <h2>Count: { count} </h2>
//       <button onClick={() => setCount(count +1)}>Increment</button>
//     </div>
//   )
// }

// export default SideEffiect





// 3.useEffect(()=> {} ,[value]);

// import { useEffect } from 'react';
// import { useState } from 'react'

// function SideEffect() {
//   const [count ,setCount] =useState(0);

//   useEffect(() => {
//     console.log('Count: $ {count}');
//   },[count]);
//   return (
//     <div>
//       <h2>
//         Count:{count}
//       </h2>
//       <button onClick={()=> setCount(count +1)}>incr</button>
//     </div>
//   )
// }

// export default SideEffect







// import React from 'react'

// function SideEffect() {
//   setTimeout(()=>{
//     setInterval(()=>{
//     console.log("I have a mobile phone.")
//   },3000);
//   return (
//     <div>
//       <h2>I Am Happy</h2>
//     </div>
//   )
// }

// export default SideEffect




import React from 'react'
function SideEffect() {
  return (
    <div>
      
    </div>
  )
}

export default SideEffect
