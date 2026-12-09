const describePatient = (p) => {

 const name = p.person.display;
 const gender = p.person.gender;
 const age = p.person.age;
 const birthdate = p.person.birthdate;
 const uuid = p.person.uuid;

 return `${name} is a ${age}-year-old ${gender} born on ${birthdate}. Person UUID: ${uuid}, Patient UUID: ${p.uuid}`;   

}
