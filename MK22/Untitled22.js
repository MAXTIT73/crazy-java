const oblicz = document.querySelector("button")

function funkcja_obliczeniowa(event){
    event.preventDefault()
    const checkboxy = document.querySelectorAll("input[type='checkbox']:checked")
    // const miasto = document.querySelector("#miasto").value
    // const raty = document.querySelector("#raty").value
    const tabela = document.querySelector("table")




    tabela.innerHTML=`
        <tr>
            <th>Kurs</th>
            <th>Kwota</th>
        </tr>
    `
    for(let kurs of checkboxy){
        tabela.innerHTML += `<tr>
        <td>${kurs.name}</td>
        <td>${kurs.value}</td>
        </tr>` 
    }
}

oblicz.addEventListener("click", funkcja_obliczeniowa)
