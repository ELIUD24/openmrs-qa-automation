const patient = {
    uuid: "5c8e1b2a-3f4d-4a6b-9c7e-1d2f3a4b5c6d",
    person: {
        display: "John Doe",
        gender: "M",
        birthdate: "1980-01-01",
        age: 43,
        uuid: "1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p"
    }
};

console.log(patient.person.display); // Output: John Doe    
console.log(patient.person.uuid); // Output: 1a2b3c4d-5e6f-7g8h-9i0j-1k2l3m4n5o6p   
console.log(patient.uuid); // Output: 5c8e1b2a-3f4d-4a6b-9c7e-1d2f3a4b5c6d
