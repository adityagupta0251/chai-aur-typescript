let subs: number | string = '1M'

let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending'

apiRequestStatus = 'success'
// apiRequestStatus = 'not success' Error: Type '"not success"' is not assignable to type '"pending" | "success" | "error"'.


let airlineSeat: 'aisle' | 'middle' | 'window' = 'aisle'

airlineSeat = 'window' // This is correct

const orders = ['12', '20', '50', '100', '200']
// let currentOrder;
// let currentOrder: any;

// Above boths are bad practices


// Best practice is to use union types
let currentOrder: string | undefined;
for(let order of orders){
    if(order === '20'){
        currentOrder = order
        break;
    }
}

// currentOrder = 42  Now this will incorrect & not useable


// console.log(`Current order is ${currentOrder}`) 
// It could uncertain that what type currentOrder will hold, so we can use union types here
// for this we can set let currentOrder: string | undefined;


// Now this is fine
console.log(`Current order is ${currentOrder}`) 

