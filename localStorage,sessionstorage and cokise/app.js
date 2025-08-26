// local storge -> aapke browser ke ander data ko store karna jo ki
//  browser band hone par bhi delete na ho

// sessionStorage -> ye data ko temprarely store karta  hai mtln ki 
// tab band karne par data delete ho jaega

// cookies -> ye bhi data ko store karta hai ye aapke browser me 
//  cookie name ka property me save hota hai and ye cookie kam data 
// ya light data ke liye hota hai

//  1. store ya save karna => 
          localStorage.setItem("name","harsh")

// 2 . data fetch ya nikalna
 let val = localStorage.getItem("name")

 // 3. remove kare => 
          let removeItem = localStorage.removeItem("name")
 // 4. update kare =>
          localStorage.setItem("name", " harshhita")

 //  array ka data kise set kare local storage me =====

 localStorage.setItem("freands" ,JSON.stringify(["ram", "shyam", "aman"]))

          