//Assignment 1: User Profile Manager
//----------------------------------

//Test data:
const user={
  id:101,
  name:"Ravi",
  email:"ravi@gmail.com",
  role:"student",
  isActive:true
};

//Tasks:
//    1. Read and print the user’s name and email
console.log("Name:",user.name);
console.log("Email:",user.email);
//    2. Add a new property lastLogin: "2026-01-01"
user.lastLogin="2026-01-01";
console.log("After adding lastLogin:",user);
//    3. Update role from "student" to "admin"
user.role="admin";
console.log("After updating role:",user);
//    4. Delete the isActive property
delete user.isActive;
console.log("After deleting isActive:",user);
//    5. Use Object.keys() to list all remaining fields
const keys=Object.keys(user);
console.log("Remaining fields:",keys);



//Assignment 2: Exam Result Summary
//---------------------------------

//Test data:
const marks={
  maths:78,
  physics:65,
  chemistry:82,
  english:55
};

//Tasks:
//    1. Calculate total marks
const total=marks.maths+marks.physics+marks.chemistry+marks.english;
console.log("Total Marks:",total);
//    2. Calculate average marks
const avg=total/4;
console.log("Average Marks:",avg);
//    3. Find the highest scoring subject
let highSub="";
let highMark=0;
for(let sub in marks){
  if(marks[sub]>highMark){
    highMark=marks[sub];
    highSub=sub;
  }
}
console.log("Highest Scoring Subject:",highSub,highMark);
//    4. Add a new subject computer: 90
marks.computer=90;
console.log("After adding computer:",marks);



//Assignment 3: Application Settings Controller
//---------------------------------------------

//Test data:
const settings={
  theme:"light",
  notifications:true,
  autoSave:false,
  language:"en"
};

//Tasks:
//    1.Toggle theme between "light" and "dark"
settings.theme=settings.theme==="light"?"dark":"light";
console.log("Theme:",settings.theme);
//    2. Turn autoSave to true
settings.autoSave=true;
console.log("AutoSave:",settings.autoSave);
//    3. Remove the notifications setting
delete settings.notifications;
console.log("After deleting notifications:",settings);
//    4. Freeze the settings object so it cannot be modified
Object.freeze(settings);
console.log("Settings frozen:",settings);
