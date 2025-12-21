let response :any = '42'
let numericlength:number = (response as string).length    // forcefully type assertion 


type Person = {
    name : string;
}
let personString = '{"name":"ojasv dixit"}'
let personObj = JSON.parse(personString) as Person 
console.log(personObj);

const inputELements = document.getElementById("username") as HTMLInputElement   // type assertion


let value :any
value ='hello'
value=123
value= [1,2,4]
value.toUpperCase()

let newVal :unknown
newVal ='hello'
newVal=123
newVal= [1,2,4]
newVal.toUpperCase()   // error

if(typeof newVal ==='string'){
    newVal.toUpperCase()
}


try{

}
catch(error){
   if(error instanceof Error)
    console.log(error.message);
 
   console.log("Error :", error);
}


const data: unknown= "Hello Hii"
const strData :string =data as string

type Role = 'admin'| 'user'| 'superadmin'

function redirectBasedOnRole(role:Role):void{     // means I don't care what to return thats why void written 
     if(role ==='admin'){
        console.log('Redirect to admin dashboard');
         return
     }
      if(role ==='user'){
        console.log('Redirect to user dashboard');
        return
     }
  role;   // now here type of this role is superadmin
}

function neverReturn():never{
    while(true){

    }
}
