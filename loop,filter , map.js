const body = {
    results: [
        { uuid:"a1",person: {display:"John Smith", gender:"M", age: 45  } },
        { uuid:"a2",person: {display:"Mary Jones", gender:"F", age: 31  } },
        { uuid:"a3",person: {display:"Tom Brown", gender:"M", age: 12  } },
    ]
};

//loop and print names 
for (const p of body.results) {
    console.log(p.person.display);
}

//filter by gender or age 

const women=body.results.filter(p => p.person.gender === "F");
//console.log(women.at(0).person.display); // Output: Mary Jones
const men=body.results.filter(p => p.person.gender === "M");
//console.log(men.at(0).person.display); // Output: John Smith

const adults=body.results.map(p => p.person.age >= 18);
const children=body.results.filter(p => p.person.age <18);
//console.log(adults); // Output: Mary Jones
//console.log(children.at(0).person.display); // Output: Tom Brown

//map to a simple list of names
const names=body.results.map(p => p.person.display);
console.log(names); // Output: ["John Smith", "Mary Jones", "Tom Brown"]
const ages=body.results.map(p => p.person.age);
console.log(ages); // Output: [45, 31, 12]
const genders = body.results.map (p => p.person.gender);
console.log(genders); // Output: [M ,F ,M]