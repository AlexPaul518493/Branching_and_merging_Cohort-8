function LuckyNumber(guess) {
    if (guess === 4) {
        return "Congratulations! You are Lucky";
    } else {
        return "Try Again"
    }
        
}

let myLuckyNumber = LuckyNumber(4);
console.log(myLuckyNumber);


let score = 75;
function gradingSystem() {
    if (score >= 50) { 
        return "PASSED!"
    } else { 
        return "FAILED!!!!!"
    }

}

function gradeStudent(score) {
    if (score >= 70) {
        return "A";
    } else if (score >= 60 && score <= 69)  {
        return "B"
    } else {
        return "F"
    }
}

let studentGrade = gradeStudent(65);
console.log("student Grade!", studentGrade);
