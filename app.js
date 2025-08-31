// Ques 1
let name = "Gotam Das";
let age = 22;
let occupation = "Software Developer";
let email = "gotamkhatri11@gmail.com";
let phone = "304-8460-775";
let education = "Bs(Cs)";
let city = "Karachi Pakistan";
const institute = "Jawan Pakistan";

let biodata = `
Name: ${name} <br>
Age: ${age} <br>
Occupation: ${occupation} <br>
Email: ${email} <br>
Phone Number: ${phone} <br>
City: ${city} <br>
Institue Name: ${institute} <br>
Education: ${education} <br>
`;

document.write(biodata);

// Ques 2
//  Example with var
    var studentName = "Gotam Das";
    document.write("Using var → Student Name: " + studentName + "<br>");

    // Example with let
    let studentAge = 22;
    document.write("Using let → Student Age: " + studentAge + "<br>");

    // Example with const
    const instituteName = "Jawan Pakistan";
    document.write("Using const → Institute Name: " + instituteName + "<br>");

// Ques3
let Math = 90;
let English = 82;
let science = 94;
let Urdu = 85;
let totalMarks =  400; // since 4 subjects, each out of 100

let obtainedMarks = Math + English + science + Urdu;

let percentage = (obtainedMarks / totalMarks) * 100;

let grade;
if (percentage >= 90){
    grade = "A+";
} else if (percentage >= 80) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 50) {
    grafe = "C";
} else {
    grade = "fail";
}

let result = `
Marks Sheet <br>
---------------------<br>
Math: ${Math} <br>
English: ${English} <br>
science: ${science} <br>
Urdu: ${Urdu} <br>
---------------------<br>
Total Marks: ${totalMarks} <br>
Obtained Marks: ${obtainedMarks} <br>
Percentage: ${percentage.toFixed(2)}%
`;
document.write(result);