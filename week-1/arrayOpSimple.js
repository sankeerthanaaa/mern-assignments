console.log('A:1')
//*Assignment 1: Daily Temperature Analyzer
//---------------------------------------
//cenario : You are analyzing daily temperatures recorded by a weather app.
//
//est data:
const temperatures = [32, 35, 28, 40, 38, 30, 42];
//
//asks:
//   1. filter() temperatures above 35
let res = temperatures.filter(temperatures=>temperatures>35)
console.log(res)
//   2. map() to convert all temperatures from Celsius → Fahrenheit
let res1=temperatures.map(tempObj=> tempObj*9/5+32)
console.log(res1)
//   3. reduce() to calculate average temperature
let sum=temperatures.reduce((acc,ele)=>acc+ele,0)
let avg =sum/temperatures.length;
console.log(avg)
//   4. find() first temperature above 40
let first40=temperatures.find(temp=>temp>40);
console.log(first40);
//   5. findIndex() of temperature 28
let index28=temperatures.findIndex(temp=>temp===28);
console.log(index28);

console.log('A:2')


//ssignment 2: Online Course Name Processor
//-----------------------------------------
//cenario : You are preparing a course list for display on a website.
//
const courses = ["javascript", "react", "node", "mongodb", "express"];
//1. filter() courses with name length > 5
let res2 = courses.filter(courses=>(courses.length)>5)
console.log(res)
// 2. map() to convert course names to uppercase
let res22 = courses.map(courses=>courses.toUpperCase())
console.log(res22)
//3.reduce() to generate a single string:
  //            "JAVASCRIPT | REACT | NODE | MONGODB | EXPRESS"

let r2 = courses.reduce((accum , elem)=> accum + "|" + elem.toUpperCase())
    console.log(r2)
//4.find() the course "react"
let res3=courses.find(courses=>courses=='react')
console.log(res3)
// 5. findIndex() of "node" 
let res4=courses.findIndex(courses=>courses=="node")
console.log(res4)

console.log('A:3')

//ssignment 3: Student Marks List
//-------------------------------
//cenario : You receive marks from an exam system.
//
//est data:
const marks = [78, 92, 35, 88, 40, 67];
//
//asks:
//   1. filter() marks ≥ 40 (pass marks)
const passedMarks=marks.filter(mark=>mark>=40);
console.log("Pass Marks:",passedMarks);
//   2. map() to add 5 grace marks to each student
const graceMarks=marks.map(mark=>mark+5);
console.log(graceMarks);
//   3. reduce() to find highest mark
const highestMark=marks.reduce((max,mark)=>mark>max?mark:max);
//   4. find() first mark below 40
const firstFail=marks.find(mark=>mark<40);
console.log(firstFail);
//   5. findIndex() of mark 92
const indexOf92=marks.findIndex(mark=>mark===92);
console.log(indexOf92);