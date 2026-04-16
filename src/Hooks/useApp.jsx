import React, { useEffect, useState } from 'react';

const useApp = () => {
    const [apps, setApps] = useState([]);
          const [loading, setloading] = useState (true)
             useEffect(()=> {
               const fetchData = async()=> {
                const res = await fetch("/data.json");
                const data = await res.json();
                console.log(data);
        
                setTimeout(() =>{
                  setApps(data);
                setloading(false);
                }, 2000);
        
                
                
               };
               fetchData();
             }, []);
        
              
   
        
            return{apps, loading};
        
};

export default useApp;