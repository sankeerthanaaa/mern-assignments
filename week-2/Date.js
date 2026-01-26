//Assignment 1: Date Creation & Extraction (Beginner)
//---------------------------------------------------
//Tasks:
//       1. Create a Date object for current date & time.
let date1=new Date()
//       2. Extract and display:
let y1=date1.getFullYear()
console.log(y1)
  //                  * Year
let m1=date1.getMonth()+1
console.log(m1)
  //                  * Month (human readable)
let d1=date1.getDate()
console.log(d1)
   //                 * Date
     //               * Day of week
let days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
let day1=days[date1.getDay()]
console.log(day1)
  //                  * Hours, minutes, seconds
let t1=date1.getMinutes()
let h1=date1.getHours()
let s1=date1.getSeconds()
console.log(h1,t1,s1)
    //  3. Display the date in this format:
     //               DD-MM-YYYY HH:mm:ss
console.log(d1+"-"+m1+"-"+y1+" "+h1+":"+t1+":"+s1)








/*Assignment 2: Date Comparison & Validation (Beginner → Intermediate)
--------------------------------------------------------------------

 Given:*/
let enrollmentDeadline=new Date("2026-01-20")

//Tasks:
  //1.Check if:
let date2=new Date()
    //  * Today is before deadline → "Enrollment Open"
if(date2<enrollmentDeadline)
  console.log("Enrollment Open")
      //* Today is after deadline → "Enrollment Closed"
else
  console.log("Enrollment Closed")

//  2. Validate user input date:
//      * Input: "2026-02-30"
let input="2026-02-30"
let date3=new Date(input)
let parts=input.split("-")
let y=Number(parts[0])
let m=Number(parts[1])
let d=Number(parts[2])

if(date3.getFullYear()===y && date3.getMonth()+1===m && date3.getDate()===d)
  console.log("valid")
else
  console.log("not valid")








//Assignment 3: Age Calculator (Intermediate)
//-------------------------------------------
//Input:
let dob=new Date("2006-11-01")
let current=new Date()

//Tasks:
//        1. Calculate exact age in years
let age=current.getFullYear()-dob.getFullYear()
let mDiff=current.getMonth()-dob.getMonth()
if(mDiff<0||(mDiff===0&&current.getDate()<dob.getDate())){
  age--
}
console.log(age)
