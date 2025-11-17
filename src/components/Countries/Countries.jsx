import React, { use, useState } from 'react';
import Country from '../Country';


const Countries = ({coutriesdata}) => {
    const countriespromise = use(coutriesdata)
    const countries = countriespromise.countries
    const [countryvisited ,setCountryvisited] = useState([])
    const [visitedflag , setVisiteflag] =useState([])

    const handelernoofcountry = (country)=>{
     const newvisitedcountry = [...countryvisited , country]
     setCountryvisited(newvisitedcountry)
    }

    const handelerflag =(flag)=>{
      const newvisitedflag =[...visitedflag ,flag]
      setVisiteflag(newvisitedflag)
    }
 
    return (
             <div>
                 <h3>length of the countris :{countries.length} </h3>
                 <h3>Total Country Visited:{countryvisited.length} </h3>
                 <h3>Total visited flags :{visitedflag.length} </h3>
                 <ol>
                                   {countryvisited.map((country) => (
                    <li key={country.cca3}>{country.name.common}</li>
                ))}

                 </ol>
                 <div className='visitedflagcontainer'>
                    {
                        visitedflag.map((flag , index)=> <img key={index} src={flag} ></img>)
                    }
                 </div>
        <div className='grid'>
      
            {
                countries.map(country=> <Country country ={country} key={country.cca3.cca3} 
        handelernoofcountry = {handelernoofcountry}  handelerflag = {handelerflag}
                />)
            }
           
        </div>
             </div>
    );
};

export default Countries;