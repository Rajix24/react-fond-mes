import React, {useState, useEffect, useMemo } from "react";
import CarteMateriel from "./CarteMateriel";


export default function Catalogue() {
  // À compléter : chargement des données, recherche et affichage des cartes.
  const [materiels, setmateriels] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const res = await fetch("./materiels.json");
      if (!res.ok) {
        throw new Error("not found file json");
      }
      const fileJson = await res.json();
      setmateriels(fileJson);
    };

    getData()
  }, []);


  // const reseach = useMemo(()=>{
  //     const search = materiels.filter((items)=>{
  //       return items != 
  //     })
  // }, [])


  const handleSearch = (e)=>{
    e.preventDefault()
    const value = e.target.search.value
      const search = materiels.filter((items)=>{
        return items.nom === value 
      })
      if(search.length == 0){
        return <p>noting has found</p>
      }
      console.log(search)
      setmateriels(search)
  }





  console.log(materiels)

  return (
    <div className="container">
      <div className="search">
        <form onSubmit={handleSearch}>
        <input type="text" placeholder="search with nom"  name="search"/>
        <button type="submit"> search</button>
        </form>
      </div>
    {materiels.map((materiel)=>(
      <div className="name" key={materiel.id}>
        <CarteMateriel Materiel={materiel}/>
      </div>
      ))}
    </div>
    
      
  );
}
