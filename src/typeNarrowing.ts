function getOrder (product: string|number){
    if(typeof product==='string'){
        return `Get product with name ${product}`
    }
    return `Get product with id ${product}`
}

function getReview(review:'good'|'bad'|'average'|number){
  if(review=='good'){
    return 'The review is good'
  }   
  if(review=='bad'|| review ==='average'){
    return 'Not good'
  }
  return `The review score is ${review}`
}

class goodResponse {
    review(){
        return 'The review is good'
    }
}

class badResponse {
    review(){
        return 'The review is bad'
    }
}
function review(res:goodResponse|badResponse ){
    if(res instanceof badResponse){
        return res.review()
    }
}



type chaiOrder ={
    type:string,
    sugar:number
}
function isChaiOrder(obj:any):obj is chaiOrder{
    return (
        typeof obj === 'object' && obj!=null && 
         typeof obj.type ==='string' && typeof obj.sugar ==='string'
    )

}
 function serveOrder (item:chaiOrder |string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with sugar ${item.sugar}  `
    }
    return `Custom chai : ${item.toUpperCase()}`
 }

 type product1 = {type:"electronics" , total :number}
 type product2 = {type:"clothes" , amount :number}
 type product3 = {type:"decor" , price :number}

 type product = product1| product2| product3

 function takeOrder ( order:product){
    switch(order.type){
        case "electronics":
            return 'Electronics items'
            break
        
    }
 }

 function isStringArray(arr:unknown): arr is string[]{

 }