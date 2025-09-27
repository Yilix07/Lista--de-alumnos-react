import React from "react";
import "./css/card.css"
import PropTypes from "prop-types"
const Card = ({lenguaje, url, fcolor, scolor})=>{
   return(
    <>
        <div className="card"
            style={{ background: `linear-gradient(to left, ${fcolor}, ${scolor})` }}
        >
            <img src={url} alt="Lang.sgv"/>
            <h1>{lenguaje}</h1>
        </div>
    </>
   );
};

Card.propTypes={
    lenguaje : PropTypes.string,
    url : PropTypes.string,
    scolor : PropTypes.string,
    fcolor : PropTypes.string
};

export default Card;