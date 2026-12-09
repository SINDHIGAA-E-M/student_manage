/*var v1 = 12
let l1 = "Hi"
const c1 = 17.5
var v1 = 21
v1 = 32
l1 = "Hello"

console.log(v1)
console.log(l1)
console.log(c1)

let a = 10
let b = 20
console.log(a+b)

let a1 = 10
let a2 = "10"
console.log(a1 == a2)
console.log(a1 === a2)
function sum(a,b) {
     return a+b;
}
console.log(sum(10,20))

let sum1 = function() {
    console.log(10 + 30);

}
sum1();

let sum2 = (a,b) => {
    console.log(a + b);
}
sum2(20,30);


let arr = [1,3,4,6]
console.log(arr)


console.log("start")
setTimeout(()=> {
    console.log("Delayed time")
},20000)
console.log("Waiting")
console.log("End")

const myPromise = new Promise((resolve,reject) => {
    let orderPlaced = false
    if(orderPlaced) {
        resolve("Successful")

    }
    else {
        reject("Rejected")


    }
});
myPromise.then((result) =>{
    console.log(result);
}).
catch((result)=>{
    console.log(result)
}).finally(()=>{
    console.log("no orders")
});
*/

// async function fun(){
//         return "successful";
// }
// fun().then((res)=>{
//     console.log(res);
// })

function fun(){
        return new Promise((resolve)=>{
            setTimeout(()=>{
                console.log("Delayed Time");
                resolve()
            },2000);
            
        });
}

async function dis(){
    console.log("start");
    await fun();
    console.log("end");
}
dis();
