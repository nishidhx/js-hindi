// singleton
// Object.create

// object literals

const mySym = Symbol("key1")


const JsUser = {
    name: "Hitesh",
    "full name": "Hitesh Choudhary",
    [mySym]: "mykey1",
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email) // "Hitesh Choudhary"
// console.log(JsUser["email"]) // same as above
// console.log(JsUser["full name"]) // if key is "fullname " sgtring then cannot use .fullname
// console.log(JsUser[mySym]) using[mysym] for symbol

JsUser.email ="navya@chatgpt.com"
console.log(JsUser) // here email will be changes since object was const not the elements inside it

//0bject.freeze(JsUser) // freeze the object , cannot change any value now

JsUser.email ="khwahish@google.com"
console.log(JsUser);

JsUser.greeting = function(){
    console.log("hello js user")
}
JsUser.greetingtwo = function(){
    console.log(`hello Jsuser, ${this.name} `) // here this is used  for acessing element inside the object
}                                              // inside the Js User
console.log(JsUser.greetingtwo());//hello Jsuser, Hitesh 
                                   // undefined

console.log(JsUser.greeting)// [Function (anonymous)]
console.log(JsUser.greeting()) //hello js user
                              // undefined

