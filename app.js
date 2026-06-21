console.log("JavaScript Arrays Lesson")

/*
1. string
2. number
3. boolean
4. null
5.

6.array
7.objects
*/


const myName = 'Ahmed'

console.log(myName.toUpperCase())

console.log(myName.toLowerCase())

function sayHello(name) {
    console.log('Hello ' + name)
}

sayHello('Sadeq')



// Arrays Lesson Start

// Declare an array

const myStudents = ['Fatema', 'Sara', 'Malak']

console.log(myStudents)

// accessing values in the array

console.log(myStudents[0])


console.log(myStudents.length)


// pop(): removes the last element from the array

myStudents.pop()

console.log(myStudents)


//push(): add an element to the end of the array
myStudents.push('Zainab')

console.log(myStudents)

// shift(): removes the first element in th array

myStudents.shift()

console.log(myStudents)

// unshift(): adds an elements to the beggening of the array
myStudents.unshift('Bushra')

console.log(myStudents)



// Exercise 1:
// Create an array called technologies that contains: 'HTML', 'CSS', 'JavaScript'
// add Python to the end of the array
// add Node to the beggening of the array

const technologies = ['HTML', 'CSS', 'JavaScript']

technologies.push('Python')
technologies.unshift('Node')

console.log(technologies)

// splice(): add or remove element from array
//splice(startingPoint, deleteCoun)

//adding
technologies.splice(2, 0, 'c++')
console.log(technologies)

//removing
technologies.splice(2, 1)
console.log(technologies)



myStudents[5] = 'New Value'
console.log(myStudents)


console.log(myStudents.length - 1)

console.log(myStudents[myStudents.length - 1])


console.log(myStudents.at(-1))


// looping through an array
for(let i = 0; i < myStudents.length; i++ ){
    console.log(myStudents[i])
}


console.log('------------------')

// for of: alternative way to loop

for(let oneStudent of myStudents){
    console.log(oneStudent)
}


// includes(): checks if the value is in the array
console.log(myStudents.includes('Zaid'))


// indexOf(): 
console.log(myStudents.indexOf('Zaid'))



myStudents.forEach(function(oneStudent){console.log(oneStudent)})

for (let lan of technologies) {
    console.log(lan)
}

console.log('-------------------------')

for (let i = 0; i < technologies.length; i++) {
    console.log(technologies[i])
}

console.log("-----------------")

technologies.forEach(function(i){
    console.log(i)
})


