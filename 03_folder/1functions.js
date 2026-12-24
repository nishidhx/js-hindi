console.log("H");
console.log('A');
console.log('T');

function saymyname(){
    console.log("H");
    console.log('A');
    console.log('T');
}
function addtwonumbers(number1 , number2){ // number1,number2 are parameters
    //console.log(number1+number2) // if this  and line 17,18 are executed : gives undefined
    let result = number1 + number2
    return result
    console.log("hites") // after return cannot use 
}
//addtwonumbers(3,5) // : 3,5 are arguments
const result= addtwonumbers(3,4)
console.log("result:",result) // output = result: 7

function loginusername(username){
    if(username === undefined){      //(!username) = same meaning to get inside username if should be true
                                     // so,if username is "" which is considered false !username = !false = true
                                     // gives output enter a username /n undefined 
        console.log("enter a username")
        return // now we wont go to nxt statement because of return
    }
    return `${username} just logged in`

}
console.log(loginusername("navya"))// navya just logged in
// if we don't write console.log then again it gives output undefined

console.log(loginusername("")) // enter a username
                            //undefined



function calculatecartprize(...num1){
    return num1
}

console.log(calculatecartprize(200,300,400)) //[ 200, 300, 400 ]

function calculatecartprize_2( val1,val2,...num2){
    return num2
}

console.log(calculatecartprize_2(200,300,400,500,1000)) //[ 400, 500, 1000 ]

const user ={
    username:"navya",
    price:599
}
function handleobject(anyobject){
    console.log(` username is ${anyobject.username} , price is ${anyobject.price}`) // if prices is written then output undefined
}
handleobject(user) //username is navya , price is 599

handleobject({
    username :"sam",
    price:999
})//username is sam , price is 999


const mynewarray =[100,200,300,400,500]

function  returnsecondvalue(getarray){
    return getarray[1]
}
console.log(returnsecondvalue(mynewarray));//200




