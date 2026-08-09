console.log("1" + 1) // output: 11 because string + number = string
console.log(1 + "1") // output: 0 because string - number = number
console.log("1" + 1 + 2) // output: 112 because string + number + number = string
console.log(1 + 2 + "1") // output: 31 because number + number + string = string

console.log(+true) // output: 1 because +true = 1
console.log(+false) // output: 0 because +false = 0 

console.log(+"") // output: 0 because +"" = 0  
 

// this tricky code is not use in production 

console.log(null>=0) // output: true because null = 0
