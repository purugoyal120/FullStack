// function add(fn){
//     let obj = {};
//     return function(x,y){
//         let key = 'x,y';
//         if(obj.hasOwnProperty(key)){
//             console.log('from cache');
//             return obj[key];
//     }
//     let res= fn(x,y);
//     obj[key] = res;
//     return obj[key];
// }
// }
// const add1 = add((x,y)=>{
//     return x+y;
// });
// console.log(add1(10,20));
// console.log(add1(10,20));


// let obj = {
//     name: "Puru",
// };
// let myobj = Object.create(obj);
// console.log(myobj);

class Student{
    #r_no
    constructor(name, course) {
        this.name = name;
        this.course = course;
    }
    getRollNo(){
        console.log(this.#r_no);
    }
    setRollNo(n){
        let s =new Student("Puru","B.Tech");
        s.setRollNo(1);
        console.log(s);
    }
}