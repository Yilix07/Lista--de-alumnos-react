import React from "react";
import Card from "./Card";

const Cards = () =>{
    const datos = [
        {
            "lang": "Python",
            "url":"https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
            "fcolor":"#00c3ff",
            "scolor":"#ffff1e"
        },
        {
            "lang": "PHP",
            "url": "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg",
            "fcolor":"#00c3ff",
            "scolor":"#ffff1e"
        },
        {
            "lang": "Java",
            "url":"https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg",
            "fcolor":"#00c3ff",
            "scolor":"#ffff1e"
        },
    ]
    
    return(
        <>
        {datos.map((obj) => {
            return <Card 
            key={obj.lang} 
            lenguaje={obj.lang} 
            url={obj.url}/>;
           })
        }
        
        </>
    )
}

export default Cards;