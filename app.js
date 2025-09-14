// chapter 17 

// Question 1
    //   var multiArray = [ [], [], [] ];

    //     multiArray[0].push("Melon", "Mango"); 
    //     multiArray[1].push("Pear", "Strawberry");
    //     multiArray[2].push("Cherry", "Orange");

    //     document.write("<h3>Fruits Table:</h3>");
    //     for (var i = 0; i < multiArray.length; i++) {
    //         document.write("Row " + (i+1) + ": " + multiArray[i].join(", ") + "<br>");
        // } 

        // Question 2
    //       var matrix = [
    //     ["0 1 2 3"],
    //     ["1 0 1 2"],
    //     ["2 1 0 1"]
    // ];

    // document.write("<h3>Matrix:</h3>");
    // for (var i = 0; i < matrix.length; i++) {
    //     document.write(matrix[i] + "<br>");
    // }

    // Question 3 
// for (var i = 1; i <= 10; i++) {
//   document.write(i, "<br>");
// }

// Question 4

// var tableNumber = +prompt("Enter a number to show its multiplication table");

// var tablelength = +prompt("Enter a length multiplication table");

// for (var i = 1; i <= tablelength; i++) {
//   document.write(tableNumber, " x ", i, "=", tableNumber * i, "<br>");
// }

// Question 5
 
    // var fruits = ["apple",
    //      "banana", "mango", "orange", "strawberry"];

    // document.write("<h3>Fruits List:</h3>");
    // for (var i = 0; i < fruits.length; i++) {
    //     document.write(fruits[i] + "<br>");
    // }
    // document.write("<br>"); 
    // for (var i = 0; i < fruits.length; i++) {
    //     document.write("Element at index " + i + " is " + fruits[i] + "<br>");
    // }

    // Question 6
// a

//     document.write("<h3>Counting:</h3>")
//     for (var i = 1; i <= 15; i++) {
//   document.write(i + ",");
// }

// b

//    document.write("<h3>Reverse counting:</h3>")
// for (var i = 10; i >= 1; i--) {
//   document.write(i + ",");
// }

// c
//   document.write("<h3>Even:</h3>");
//     for (var i = 0; i <= 20; i += 2) {
//         document.write(i + ", ");
//     }

    // d
    //   document.write("<h3>Odd:</h3>");
    // for (var i = 1; i <= 20; i += 2) {
    //     document.write(i + ", ");
    // }

    // e
    //   document.write("<h3>Series:</h3>");
    // for (var i = 2; i <= 20; i += 2) {
    //     document.write(i + "k, ");
    // }

    // Question 7

    //    var A = ["cake", "apple pie", "cookie", "chips", "patties"];
    // var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
    // var found = false;

    // for (var i = 0; i < A.length; i++) {
    //     if (A[i] === userInput) {
    //         found = true;
    //         break;
    //     }
    // }

    // if (found) {
    //     alert(userInput + " is available at index " + i + " in our bakery");
    // } else {
    //     alert("We are sorry. " + userInput + " is not available in our bakery");
    // }

    // Question 8

// var A = [24, 53, 78, 91, 12]
// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }document.write("<h3>Array items:  ");
//     for (var i = 0; i < A.length; i++) {
//         document.write(A[i] +",");
//     }
//     document.write(" </h3>");
//     document.write("<h3>The largest number is " + largest+"</h3>");

// Question 9
// var A = [24, 53, 78, 91, 12]
// var smallest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }document.write("<h3>Array items:  ");
//     for (var i = 0; i < A.length; i++) {
//         document.write(A[i] +",");
//     }
//     document.write(" </h3>");
//     document.write("<h3>The Smallest number is " + smallest+"</h3>");


// Question 10
//    document.write("<h3>Multiples of 5:</h3>");
//     for (var i = 5; i <= 100; i += 5) {
//         document.write(i + ", ");
//     }
 
// chapter 21-22

// Question 1
//  var firstName = prompt("Enter your first name:").toLowerCase();
//     var lastName = prompt("Enter your last name:").toLowerCase();
//     var fullName = firstName  + lastName;
//     document.write("<h3>Hello, " + fullName + " Welcome!</h3>");

// Question 2
 
// var mobileModel = prompt("Enter your favorite mobile phone model:");
//     var lengthOfmobile = mobileModel.length;

//     document.write("<h4>My favorite phone is: " + mobileModel + "</h4>");
//     document.write("Length of string: " + lengthOfmobile);

//  END




