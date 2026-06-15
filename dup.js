
function dup(arr2){
  let b  =[...new Set(arr2)]
   return b
}
console.log(dup([1,2,3,4,4,2]))