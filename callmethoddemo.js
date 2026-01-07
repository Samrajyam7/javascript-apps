//Call method
const studentInfo = {
  studentDetails: function (age, qualification) {
    return (
      this.FirstName + " " + this.LastName + " " + age + " " + qualification
    );
  },
};
const student = {
  FirstName: "Samrajyam",
  LastName: "Nallagorla",
};
console.log(studentInfo.studentDetails.call(student, 18, "B.Tech")); // Samrajyam Nallagorla 18 B.Tech
