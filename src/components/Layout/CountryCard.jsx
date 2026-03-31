import React from 'react'
import {NavLink} from 'react-router-dom'
import { FaLongArrowAltRight } from "react-icons/fa";

const CountryCard = ({country}) => {
    const {flags,name,population,region,capital} = country;
  return (
   <li className='country-card card'>
    <div className='container-card bg-white-boc'>
        <img src={flags.svg} alt={flags.alt} />
        <div className='countryInfo'>
            <p className='card-title'>{name.common}</p>
            <p>
                <span className='card-description'>Population :</span>
                {population}
            </p>
             <p>
                <span className='card-description'>Region :</span>
                {region}
            </p>
             <p>
                <span className='card-description'>Capital :</span>
                {capital}
            </p>
            <NavLink to={`/country/${name.common}`}>
            <button>Read More <FaLongArrowAltRight /></button>
            </NavLink>
        </div>
    </div>
    </li>
  )
}

export default CountryCard;
