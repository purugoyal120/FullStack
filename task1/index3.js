// let obj={
//     name:"GLA"

// }
// let obj2= Object.create(obj);
// obj2.name="Puru";
// console.log(obj2);

let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        return reject({
            message: "Promise Rejected"
        });
    }, 1000);
});
promise1.then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
}).finally(() => {
    console.log("Promise is Settled");
});
