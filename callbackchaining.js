const personInfo = () => {
  setTimeout(() => {
    console.log("info");
    let pid = [1001, 1002, 1003];
    console.log(pid);
    setTimeout(
      (roll_num) => {
        const data = {
          nmae: "sam",
          qualificatio: "btech",
        };
        console.log(
          "sname ${data.name} qualification ${data.qualification} id is ${roll_num}"
        );
      },
      2000,
      pid[1]
    );
  }, 2000);
  personInfo();
};
