
function palidrome(str){
    let rev = str.split("").reverse("").join("")
    
    return str==rev
}
console.log(palidrome("malayalam"))