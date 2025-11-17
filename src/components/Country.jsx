import React, { useState } from 'react';

const Country = ({country , handelernoofcountry , handelerflag}) => {

    const [visited , setVisited] = useState(false)
    const handeler =()=>{
{
    if(visited){
        setVisited(false)
    }
    else{
        setVisited(true)
    }
}


     handelernoofcountry(country)

    }


    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
  
     
            <h4>name :{country.name.common} </h4>
            <p>population:{country.population.population} </p>
                      <p>area:{country.area.area}
                        {
                            country.area.area>300000? " (large country)": " (small country)"
                        } </p>
                      <button onClick={handeler}>
                        {
                            visited? "visited" : "not visited"
                        }
                      </button>
                      <button onClick={()=>handelerflag(country.flags.flags.png)}>Add the flag</button>
        </div>
    );
};

export default Country;