// array

const array=[0,1,2,3,4,5]
// shallow copy = same reference point 
//deep copy = not the same ref point (heap memory)

const myarray = new Array(1,2,3,4)
console.log(myarray) //[1,2,3,4]

// array methods
myarray.push(6)
console.log(myarray); //[ 1, 2, 3, 4, 6 ]
myarray.push(7)
myarray.pop()// deletes the last element that is 6
console.log(myarray);

myarray.unshift(9);//[ 9, 1, 2, 3, 4, 6 ] 9 gets added in the front shifting all the other elements
myarray.shift();//[ 1, 2, 3, 4, 6 ] 
console.log(myarray);


console.log(myarray.includes(9)); // false
console.log(myarray.indexOf(4)); //3
console.log(myarray.indexOf(9)); // output is -1 when index does not exist

const newarray = myarray.join()
console.log(myarray) //[1,2,3,4,6]
console.log(newarray) // 1,2,3,4,6 = type is string if you check



///////SLICE AND SPLICE////
console.log("A", myarray);[1,2,3,4,6]
const myn1 = myarray.slice(1,3) //[2,3]
console.log(myn1)

console.log(myarray);//[1,2,3,4,6]

console.log("B" , myarray) //[1,2,3,4,6]
const myn2=myarray.splice(1,3) // [2,3,4]
console.log(myn2)

console.log(myarray); //[1,6]

const ARRAY =[1,2,3,4,5,6,7,8,9,10]
const my = ARRAY.slice(1,4)
console.log(my)//[ 2, 3, 4 ]
console.log(ARRAY)//[1,2,3,4,5,6,7,8,9,10]

const MY = ARRAY.splice(2,4)
console.log(MY)//[ 3, 4, 5, 6 ]
console.log(ARRAY)//[ 1, 2, 7, 8, 9, 10 ] 

// splice(x,y) y = represents the number of elements to be deleted 

