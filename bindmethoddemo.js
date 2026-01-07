//bind method
const empInfo = {
  eId: 2002,
  eName: "Hema",
  empDetails: function () {
    return this.eId + " " + this.eName;
  },
};
const emp = {
  eId: 3003,
  eName: "Kalpana",
};
let result = empInfo.empDetails.bind(emp);
console.log(result()); // 3003 Kalpana
//bind method is used to borrow method from another object similar to call and apply method but the difference is bind method returns function reference which can be invoked later
