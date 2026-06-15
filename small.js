
function small(...num5){
    let num1 = num5[0]
    for(let a of num5){
        if(num1>a){
          num1=a

        }
    }
    return num1
   }
   console.log(small(2,3,45,))