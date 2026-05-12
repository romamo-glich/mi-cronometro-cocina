const person = {
    firstName: "Ana",
    lastName: "Martinez",
    fullName() {
        let res = this.firstName + " " + this.lastName;
        return res;
    },
    age: 30,
    isMarried: false,
    adress: {

        city: "Madrid",
        street: "Mallorca",
        postalCode: "29209",

}
   }
     console.log(person);
     console.log(person.firstName + " " + person.lastName);
     console.log(person.fullName());




