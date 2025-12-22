type productType = 'book'|'pen'|'eraser'      // literal types

function getProduct(t:productType){
    console.log(`Type is ${t}`);    
}

type Person={
    name:string,
    age?:number           // optional property
}
const p1:Person={
    name:'Ojasv'
}


type Config ={
    readonly  appName:string,
    version:string
}
const c1: Config ={
      appName:'MyApp',
    version:'1.0'
}
c1.appName='New app'   //Error cannot assign value to read only property