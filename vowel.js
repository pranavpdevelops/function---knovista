
function vowel(lett){
    let num = 0
    for(let le of lett){
        if("aeiou".includes(le)){
            num++
        }
    }
    return num
}

console.log(vowel("javascript"))