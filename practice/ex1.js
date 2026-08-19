const countries = [
  'Albania',
  'Bolivia',
  'Canada',
  'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya',
]

const webTechs = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Redux',
  'Node',
  'MongoDB',
]
// Declare an empty array;
console.log("#1")
const emptyArray = []

// Declare an array with more than 5 number of elements
console.log("#2")
const moreThanFive = [1, 2, 3, 4, 5, 6]

// Find the length of your array
console.log("#3")
console.log(moreThanFive.length)

// Get the first item, the middle item and the last item of the array
console.log("#4")
console.log(moreThanFive[0], moreThanFive[moreThanFive.length/2], moreThanFive[moreThanFive.length-1] )

// Declare an array called mixedDataTypes, put different data types in the array and find the length of the array. The array size should be greater than 5
console.log("#5")
const mixedDataTypes = [
                        "string",
                        0,
                        0.2,
                        {1 : "banana"},
                        [1,2,3,4],
                        "abc"
                    ]
console.log(mixedDataTypes.length)

// Declare an array variable name itCompanies and assign initial values Facebook, Google, Microsoft, Apple, IBM, Oracle and Amazon
console.log("#6")
const itCompanies = ['Facebook', 'Google', 'Microsoft', 'Apple', 'IBM', 'Oracle' , 'Amazon']

// Print the array using console.log()
console.log("#7")
console.log(itCompanies)

// Print the number of companies in the array
console.log("#8")
console.log(itCompanies.length)
let length = itCompanies.length

// Print the first company, middle and last company
console.log("#9")
console.log(itCompanies[0], itCompanies[4], itCompanies[length-1])

// Print out each company
console.log("#10")
console.log(itCompanies[0])
console.log(itCompanies[1])
console.log(itCompanies[2])
console.log(itCompanies[3])
console.log(itCompanies[4])
console.log(itCompanies[5])
console.log(itCompanies[6])

// Change each company name to uppercase one by one and print them out
console.log("#11")
itCompanies[0] = "FACEBOOK"
itCompanies[1] = "GOOGLE"

console.log(itCompanies[0])
console.log(itCompanies[1])

// Print the array like as a sentence: Facebook, Google, Microsoft, Apple, IBM,Oracle and Amazon are big IT companies.
console.log("#12")
console.log(itCompanies.toString())

// Check if a certain company exists in the itCompanies array. If it exist return the company else return a company is not found
console.log("#13")
let toFind = "FACEBOOK"
itCompanies.includes(toFind)
    ? console.log(toFind)
    : console.log("not found")

// Filter out companies which have more than one 'o' without the filter method
console.log("#14")
const result = []
for (const company of itCompanies){
    let countO = 0
    for (const char of company.toLowerCase())
        if (char === "o"){
            countO++
        }
    if (countO <= 1) result.push(company)
}
console.log(result)


// Sort the array using sort() method
console.log("#15")
console.log(itCompanies.sort())

// Reverse the array using reverse() method
console.log("#16")
console.log(itCompanies.reverse())

// Slice out the first 3 companies from the array
console.log("#17")
console.log(itCompanies.slice(0,3))

// Slice out the last 3 companies from the array
console.log("#18")
console.log(itCompanies.slice(itCompanies.length-3,itCompanies.length))

// Slice out the middle IT company or companies from the array
console.log("#18")
console.log(itCompanies.slice(3,4))

// Remove the first IT company from the array
console.log("#19")
console.log(itCompanies.splice(0,1))
console.log(itCompanies)


// Remove the middle IT company or companies from the array
console.log("#20")
console.log(itCompanies.splice(3,1))
console.log(itCompanies)

// Remove the last IT company from the array
console.log("#20")
console.log(itCompanies.splice(itCompanies.length-1, 1))
console.log(itCompanies)
// Remove all IT companies
console.log("#20")
console.log(itCompanies.splice())