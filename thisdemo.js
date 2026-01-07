//this  keyword importance
const einfo = {
  FirstName: "Samrajyam",
  LastName: "Nallagorla",
  FullName: function () {
    return this.FirstName + " " + this.LastName; //this keyword is used to refer current object properties
  },
};
console.log(einfo.FullName()); // Samrajyam Nallagorla
