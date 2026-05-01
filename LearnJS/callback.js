

function maincallback(callback){

console.log("this is main function")
callback()
}

function branchfunction(){

    console.log("this is second function")
}


maincallback(branchfunction)