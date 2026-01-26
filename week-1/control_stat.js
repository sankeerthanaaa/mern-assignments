//HANDS-ON 1: Smart Login Status Engine
//----------------------------------------
//
//Initial data:
    let isLoggedIn = true;
    let isProfileComplete = false;
//
//Tasks:
//   1. If user is not logged in → show "Please login"
if(isLoggedIn==false)
    console.log('please login')
//   2. If logged in but profile incomplete → show "Complete your profile"
if(isLoggedIn==true&&isProfileComplete==false)
    console.log('Complete your profile')
//   3. If logged in and profile complete → show "Welcome back!"
if(isLoggedIn=true&&isProfileComplete==true)
    console.log('Welcome back')
//   4. Store the result in message
//   5. Print the message





//HANDS-ON 2: Course Price Tag Labeler
//------------------------------------
//Initial data:
let price = 1299;

//Tasks:
//   1. If price < 500 → "Budget Course"
let tag;
if(price<500)
    tag="Budget Course"
//   2. If price between 500–1000 → "Standard Course"
if(price>500&&price<1000)
    tag="Standard Course"
//   3. If price > 1000 → "Premium Course"
if(price>1000)
    tag="Premium Course"
//   4. Store label in courseTag
//   5. Print the label
console.log(tag)




//HANDS-ON 3: Enrollment Eligibility Checker
//------------------------------------------
//Initial data:
    let hasPaid = true;
    let hasCompletedBasics = false;
let enrollMessage
//Tasks:
//   1. If both conditions are true → "Enroll Now"
if(hasPaid==true&&hasCompletedBasics==false)
    enrollMessage='Enroll Now'
//   2. Otherwise → "Complete Requirements"
else
    enrollMessage="Complete Requirements"
//   3. Use ternary operator
enrollMessage=(hasPaid&&!hasCompletedBasics)?"Enroll Now":"Complete Requirements";
//   4. Store result in enrollMessage
//   5. Print message
console.log(enrollMessage)