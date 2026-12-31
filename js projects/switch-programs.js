
// 2. Use switch to compare the value with each possible option.
// 3. Display the matching result with console.log().
// 4. Use default when the input is not valid.

// 1) Day of the week
//logic the program print the day according to the number if its 1 so the first day of the week if its 4, the 4th day of the weeek
let dayNumber = 3;

switch (dayNumber) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day number");
}

// 2) Month of the year same as previosu
let monthNumber = 8;

switch (monthNumber) {
  case 1:
    console.log("January");
    break;
  case 2:
    console.log("February");
    break;
  case 3:
    console.log("March");
    break;
  case 4:
    console.log("April");
    break;
  case 5:
    console.log("May");
    break;
  case 6:
    console.log("June");
    break;
  case 7:
    console.log("July");
    break;
  case 8:
    console.log("August");
    break;
  case 9:
    console.log("September");
    break;
  case 10:
    console.log("October");
    break;
  case 11:
    console.log("November");
    break;
  case 12:
    console.log("December");
    break;
  default:
    console.log("Invalid month number");
}

// 3) Calculator a program that could do basic maths 
let firstNumber = 20;
let secondNumber = 5;
let operator = "*";

switch (operator) {
  case "+":
    console.log(firstNumber + secondNumber);
    break;
  case "-":
    console.log(firstNumber - secondNumber);
    break;
  case "*":
    console.log(firstNumber * secondNumber);
    break;
  case "/":
    if (secondNumber === 0) {
      console.log("Cannot divide by zero");
    } else {
      console.log(firstNumber / secondNumber);
    }
    break;
  default:
    console.log("Invalid operator");
}

// 4) Number in words 
let number = 4;

switch (number) {
  case 1:
    console.log("One");
    break;
  case 2:
    console.log("Two");
    break;
  case 3:
    console.log("Three");
    break;
  case 4:
    console.log("Four");
    break;
  case 5:
    console.log("Five");
    break;
  default:
    console.log("Invalid number");
}

// 5) Grade message
let grade = "A";

switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Good work!");
    break;
  case "C":
    console.log("Satisfactory work.");
    break;
  case "D":
    console.log("You need to improve.");
    break;
  default:
    console.log("Invalid grade");
}

// 6) Traffic light action
let trafficLight = "green";

switch (trafficLight) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Get ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid traffic light color");
}
