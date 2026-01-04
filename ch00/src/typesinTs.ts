let drink = "chai"
// drink = 0

// let cups = Math.random() > 0.5 ? 10 : 5  means if our Math.random() generates a number greater than 0.5, cups will be 10, otherwise it will be 5
// x : y means if condition is true, x will be assigned, otherwise y will be assigned

let cups = Math.random() > 0.5 ? 10 : '5'
// Type inferencing : typescript infers the type of cups as number | string (union type) & its automatically adjusts based on the assigned value

// In typescript : you will get majorly 2 types of errors : Syntax errors & Type errors


let channelName = "Chaiaurcode"
// channelName = 12221 : here type number is not asignable to type

let chaiFlavour:string = "masala chai"; // Here : we are anotating the type of variable chaiFlavour as string as chaiFlavour:string
chaiFlavour = "Ginger tea";

// But again you can't assign a number to chaiFlavour


let chaiOrder:boolean = true;
// chaiOrder = "yes" : here type string is not assignable to type boolean
console.log(`I like to drink ${chaiFlavour}`)