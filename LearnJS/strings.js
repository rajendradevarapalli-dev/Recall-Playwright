


// str = "username : Admin"

// console.log(str.split(" ")[2])

// str = "rajendra \n swetha \n aadya"

// console.log(str.substring(0,4))

// console.log(str.replaceAll("r","g"))


 str = "₹51,999"


let strnum = Number(str.replaceAll("₹","").replaceAll(",",""))

priceFinal = strnum+1

console.log(priceFinal)