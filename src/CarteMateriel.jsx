import React from "react"

export default function CarteMateriel(Materiel){
    const items = Materiel.Materiel
    console.log(items)
    if(!items){
        return <h1>Materiel not found</h1>
    }
    return(
        <div className="material" key={items.id}>
            <p>NOM: {items.nom}</p>
            <p>CATEGORY: {items.categorie}</p>
            <br />
        </div>
    )
}
