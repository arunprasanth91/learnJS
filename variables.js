let name = 'arun';

let fname, sname, age, address = null;
// 8 basic data types in JS
// 1. String
sname = "prasanth";
fname = "arun";

// 2. Number
age = 25;

//3. Boolean
let isMarried = true;

// 4. Undefined
let address1 = undefined;

// 5. NaN
let address2 = NaN;

// 6. Symbol
let sym = Symbol('arun');

// 7. BigInt
let bigIntNum = 1234567890123456789012345678901234567890n;

// 8. Object
let person = {
    firstName: "arun",
    lastName: "prasanth"
};

console.log(1 / 0); // Infinity
console.log("arun" / 1); // NaN

alert(typeof address1); // undefined
alert(`name = ${1}`) // 1
alert(`name = ${"name"}`) // name
alert(`name = ${fname}`) // arun


// Type conversion 

alert(Number(fname)); // NaN
alert(String(age)); // "25"
alert(Boolean(age)); // true
alert(Boolean(0)); // false
alert(Boolean("a")); // true
alert(Boolean("")); // false
alert("1" + "2"); // 12 (string) concatenation works only with "+" for other operators JS will convert the string to number
alert("1" - "2"); // -1 (Number)
alert("1" / "2"); // 1 (Number)



// unary + converts non number to number 

alert(+"1"); // 1 (Number)
alert(+""); // 0 (Number)
alert(+true); // 1 (Number)
alert(+false); // 0 (Number)
alert(+"arun"); // NaN (Number)
alert(+"4" * +"2"); // 8 (Number)


/* Precedence	Name	Sign
…	…	…
14	unary plus	+
14	unary negation	-
13	exponentiation	**
12	multiplication	*
12	division	/
11	addition	+
11	subtraction	-
…	…	…
2	assignment	=
…	…	… */


alert( '2' > 1 ); // true, string '2' becomes a number 2
alert( '01' == 1 ); // true, string '01' becomes a number 1

// strict equality checks both value and type 
// == regular equality checks only value and converts the type if needed
alert( 0 == false ); // true
alert('' == false); // true
alert( null == undefined ); // true
alert("1" == true); // true
alert(1 == true); // true

// strict equality checks both value and type
alert( 0 === false ); // false
alert('' === false);
alert (null === undefined ); // false


age = prompt('age?', 18);

let message = (age < 3) ? 'Hi, baby!' :
  (age < 18) ? 'Hello!' :
  (age < 100) ? 'Greetings!' :
  'What an unusual age!';

alert( message );
