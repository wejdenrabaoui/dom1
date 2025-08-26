let tab = [1,15,30,90]

let somme = tab.reduce((item,acc) => item + acc , 0)


console.log(somme)
let panier = [{},{},{},{}]


function removeFromCart(id){
    return panier.filter(p => p.id !== id)
}




