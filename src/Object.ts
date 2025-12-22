const product={
    name:'Mobile',
    price:'20000',
    is5G:true
}


let mobile : {
    name:string,
    price:number,
    is5G:boolean
}
mobile={
    name:"Mobile",
    price:30000,
    is5G:true
}


type Product ={
    name:string,
    price:number,
    isAvailable:boolean
    categories: String[]
}
const p1:Product={
    name:'Laptop',
    price:40000,
    isAvailable:false,
    categories:['Gaming','Ultrabook']
}


type Order ={ orderID:string}
const o1 ={orderID:'ID12', price:500}
const o2:Order=o1;   // duck typing or structural typing



type User={
    username:string,
    password:string
}
const u1:User={
    username:'admin',
    password:'admin123'      //If password not present error will be shown
}


type Address={
    name:string,
    pinCode:number
}
type Items={
    name:string,
    quantity:number
}
type OrderInfo={
    id:string,
    address:Address,
    items:Items[]
}


type userInfo={
    name:string,
    gender:string,
    age:number
}
const updateUserinfo=(updates:Partial<userInfo>)=>{
    console.log('Updating userinfo with ', updates);
    
}
updateUserinfo({name:'Ojasv'})    // Partial makes all properties optional
updateUserinfo({gender:'Male'}) 




type orderType={
    name?:string,
    quantity?:number
}
const placeOrder=(order:Required<orderType>)=>{
    console.log(order);  
}
placeOrder({name:'Pen', quantity:10})  // Required makes all properties mandatory



type Chai = {
  name: string;
  price: number;
  isHot: boolean;
  ingredients: string[];
};

type BasicChaiInfo = Pick<Chai, "name" | "price">;

const chaiInfo: BasicChaiInfo = {   // Pick selects only specified properties from the type
  name: "Lemon Tea",
  price: 30
};

type FullChai = Omit<Chai, "ingredients" | "isHot">;

const secretChai :FullChai ={
    name:'Ginger Tea',
    price:50
}



