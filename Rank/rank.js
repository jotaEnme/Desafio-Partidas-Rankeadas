let players = [
    {name: "Magnolio", v: 85, d: 63},
    {name: "Blaster" , v: 56, d: 5},
    {name: "FullHouse", v: 800, d: 759},
    {name: "PingoDeLeite", v: 165, d: 69},
    {name: "Dedinho", v: 25, d: 0},
    {name: "Clodovil", v: 123, d: 12},
]

let vitorasRank = [
    {rank: "Ferro" , min: 0 , max: 10},
    {rank: "Bronze " , min: 11, max: 20},
    {rank: "Prata" , min: 21, max: 50},
    {rank: "Ouro" , min: 51, max: 80},
    {rank: "Diamante" , min: 81, max: 90},
    {rank: "Lendário" , min: 91, max: 100},
    {rank: "Imortal" , min: 101, max: Infinity}
]

function calcularRankPorSaldo(saldo){
    return vitorasRank.find(r => saldo >= r.min && saldo <= r.max).rank
}

function analisarPlayers(){
    return players.map(p => {
        let saldo = p.v - p.d   //players vitorias - players derrota = p.v - p.d

        return{
        name: p.name,
        vitoras: p.v,
        derrotas: p.d,
        saldo: saldo,
        rank: calcularRankPorSaldo(saldo)
        }
    })
}
console.log(analisarPlayers())