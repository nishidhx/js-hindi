const marvels =[ "thor","ironman","captainamerica"]
const dc=["superman","flashman","batman"]

//marvels.push(dc)
//console.log(marvels);//['thor','ironman','captainamerica', [ 'superman', 'flashman', 'batman' ]]
                    // the second array gets added as an element




//const greetList = ["Hello", " ", "Venkat", "!"];
//"".concat(...greetList); // "Hello Venkat!"



marvels.concat(dc)
console.log(marvels)//[ 'thor', 'ironman', 'captainamerica' ]

const allheroes = marvels.concat(dc) // concate returns new array
console.log(allheroes);//['thor','ironman','captainamerica', 'superman', 'flashman', 'batman' ]

// normally easier way 
//(spread operator)
const all_heroes = [...marvels, ...dc]
console.log(all_heroes);//['thor','ironman','captainamerica', 'superman', 'flashman', 'batman' ]
                        // this method seperates every element and returns in a combined array

const anotherarray =[0,1,2,[3,4,5,[6,7,[8,9]]]]
console.log(anotherarray.flat(Infinity))// inside flat write the depth or infinity
                                        // [0,1,2,3,4,5,6,7,8,9]


console.log(Array.isArray("hitesh")); //false
console.log(Array.from("hitesh"))//[ 'h', 'i', 't', 'e', 's', 'h' ]
console.log(Array.of('histes'))//[ 'histes' ]
console.log(Array.from({name:"hitesh"})) //[]

let score1 = 100
let score2 = 200

console.log(Array.of(score1,score2))//[ 100, 200 ]


//Array.from(5) → [] (not iterable)	      //Array.of(5) → [5]
