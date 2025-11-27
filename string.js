// string cocatenation

var message = "hello"
var name = "wolrd"

var new_var = message + name
console.log(new_var);

// if you want to add some space 

var new_varwithspace = message + " " + name

console.log(new_varwithspace);

// or

var Myname = "Midhun"

alert(message + "there" + " " + Myname)

// length property

Myname.length;

// exercise

var post = prompt("compose your post:");
var postcount = post.length;

alert("you have written" + postcount + " characters, you have" + (140-postcount+ " characters remaining."));

// slicing and extracting parts of a string

var name = "midhun"

name.slice(0,1);

// the above code gives the first letter in name variable that is "m"

// 0,1 means , slicing from 0 to 1 that means you are not including the value assigned in 1st psoition (in programming we count from zero)
// variablename.slice(x,y)

// adding slicing to the above exercise

var psotslice140 = post.slice(0,140);


// changing casing in text

var name = "midhun"


name = name.toUpperCase();

name = name.toLowerCase();

