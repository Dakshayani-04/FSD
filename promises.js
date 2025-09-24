function fun1(){
    return new Promise(function(resolve){
        setTimeout(function(){
          resolve(1)
        },1000)
    })
}
function fun2(value){
    return new Promise(function(resolve){
        setTimeout(function(){
          resolve(value+1)
        },1000)
    })
}
function fun3(value){
    return new Promise(function(resolve){
        setTimeout(function(){
          resolve(value+1)
        },1000)
    })
}
async function Exe(){
    try{
        const result1=await fun1()
        const result2=await fun2(result1)
        const result3=await fun3(result2)
        console.log (result3)
    }
    catch(err){
        console.log(err)
    }
}
Exe();
// fun1().then(function(res1){
//     console.log("fun-1 completed",res1)
//     fun2(res1).then(function(res2){
//         console.log("fun-2 completed",res2)
//         fun3(res2).then(function(res3){
//             console.log("fun-3 completed","result is :",res3)
//         })
//     })
// })
