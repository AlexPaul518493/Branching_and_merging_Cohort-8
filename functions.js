//declare
//functions without parameters

function greetings (){
    console.log("HELLO WORLD")
}

// greetings()
//add

//functions with parameters
function welcome(name){
    console.log(`Welcome to class MR/MISS/MRS ${name}`)
}

welcome("Esther")

// welcome("Ada")
// welcome("Uzoma")

function add () {
    let x =4;
    let y =6;
    console.log("the addition of x and y")
    return x + y , x * y 
}
console.log(add())

function addition (x , y){
    return x + y
}
console.log(addition(9 , 10))

function ageCheck(age){
    return age >= 18
}

        
let estherAge = ageCheck(30)
console.log(estherAge)

//write a function that checks if the lucky 4 is equal to 4
/** if it is equal to 4 , return "CONGRATULATIONS" ,
 *  else return "TRY AGAIN" */


//scope
//global scope
let score = 75;
function gradingSystem() {
    if (score >= 50) { 
        return "PASSED!"
    } else { 
        return "FAILED!!!!!"
    }

 }
function deliveryFee() {
    let fee = 5000
    return fee

}

/*write a function that grades a student score , if the score is 
1: 70-100 display "A"
2: 50-69 display "B"
3: 0-49 display "F"
*/

//ARROW FUNCTIONS
const minus = (num) =>{ 
    return num - 50
}
let result = minus(75)
