let x: number|string = '10F'  // unions can hold multiple values

let apiResponseStatus : 'pending'|'success'| 'error' ='pending'  //litral types
apiResponseStatus ='success'
// apiResponseStatus='failure'   //error

const productID=[1,20,30,40]
let product:string|undefined

for (let p of productID){
      if(p===20){
          product='mobile'
          break;
      }
}

console.log(product);
