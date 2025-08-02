console.log("JavaScript Connected!");

//  Array

// Q=1
// var studentnames = [];

// Q=2
// var studentNames = new Array("hello");

// console.log("studentNames")

// Q=3
// // var stringArray = ["apple", "banana", "cherry"];
// console.log("String Array: " + stringArray);

// Q=4
// var numberArray = [10, 20, 30, 40];
// console.log("Number Array: " + numberArray);

// Q=5
// var booleanArray = [true, false, true, false];
// console.log("Boolean Array: " + booleanArray);

// Q=6
// var mixedArray = ["hello", 123, true, "world", false];
// console.log("Mixed Array: " + mixedArray);

// Q=7
// console.log("List of Education Qualifications in Pakistan:");
// // console.log(qualifications);

// OR display one by one using a loop
// // console.log("Displaying one by one:");
// // for (var i = 0; i < qualifications.length; i++) {
// //     console.log((i + 1) + ". " + qualifications[i]);


// Array & Loops

// // Q=1
// var multiArray = [[], [], []];
// console.log("Empty multidimensional array:");
// console.log(multiArray);

// Q=2
//         // var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];

// console.log("Matrix:");
// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i].join(" "));
// }
// Q=3
//     console.log("Counting from 1 to 10:");
// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }

// var tableNumber = +prompt("Enter table number:");
// var tableLength = +prompt("Enter table length:");

// document.write("<h3>Multiplication Table of " + tableNumber + "</h3>");
// document.write("<ul>");

// for (var i = 1; i <= tableLength; i++) {
//     var result = tableNumber * i;
//     var line = tableNumber + " × " + i + " = " + result;
//     document.write("<li>" + line + "</li>");
//     console.log(line);
// }

// document.write("</ul>");



//         var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
//         var list = document.getElementById("fruitList");

//         for (var i = 0; i < fruits.length; i++) {
//             var li = document.createElement("li");
//             li.textContent = fruits[i];
//             list.appendChild(li);
// }


// // a. Counting: 1 to 15
// var counting = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
// for (var i = 1; i <= 15; i++) {
//     counting.push(i);
// }
// document.getElementById("counting").textContent = counting.join(",");

// // b. Reverse counting: 10 to 1
// var reverseCounting = [];
// for (var i = 10; i >= 1; i--) {
//     reverseCounting.push(i);
// }
// document.getElementById("reverseCounting").textContent = reverseCounting.join(", ");

// // c. Even: 0 to 20
// var even = [];
// for (var i = 0; i <= 20; i += 2) {
//     even.push(i);
// }
// document.getElementById("even").textContent = even.join(", ");

// // d. Odd: 1 to 19
// var odd = [];
// for (var i = 1; i < 20; i += 2) {
//     odd.push(i);
// }
// document.getElementById("odd").textContent = odd.join(", ");

// // e. Series: 2k to 20k
// var series = [];
// for (var i = 2; i <= 20; i += 2) {
//     series.push(i + "k");
// }
// document.getElementById("series").textContent = series.join(", ");

//    var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome! What do you want to order?");

// if (userInput) {
//     // Convert input to lowercase for case-insensitive search
//     var searchItem = userInput.toLowerCase();

//     // Search the array
//     var foundIndex = -1;
//     for (var i = 0; i < A.length; i++) {
//         if (A[i].toLowerCase() === searchItem) {
//             foundIndex = i;
//             break;
//         }
//     }


//     if (foundIndex !== -1) {
//         alert(userInput + " is available at index " + foundIndex + " in our bakery.");
//     } else {
//         alert("Sorry, " + userInput + " is not available in our bakery.");
//     }
// } else {
//     alert("You didn't enter anything!");
// }


// var A = [24, 53, 78, 91, 12];

// Assume first element is largest initially
// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// document.write("Array: " + A.join(", ") + "<br>");
// document.write("Largest number in the array is: " + largest);


//var A = [24, 53, 78, 91, 12];

// Assume first element is smallest initially
// var smallest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }

// document.write("Array: " + A.join(", ") + "<br>");
// document.write("Smallest number in the array is: " + smallest);



// var multiples = [];
// for (var i = 1; i <= 100; i++) {
//     if (i % 5 === 0) {
//         multiples.push(i);
//     }
// }
// document.getElementById("multiples").textContent = multiples.join(", ");

