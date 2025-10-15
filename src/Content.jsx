import React, { useEffect, useState } from 'react';

function Content() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    
    

    
    const interval = setInterval(() => {
      setCount(prevCount => {
        const newCount = prevCount + 1;
        localStorage.setItem('count', newCount); 
        return newCount;
      });
    }, 1000); 

    
    return () => clearInterval(interval);
  }, []);

  return (

    <>


    <div className="container border" style={{marginTop:'200px'}}>
    <div className="text-center">
        <h1 className='text-danger'>Counter Application</h1>
        <h1 className='fw-bolder'>{count}</h1>
    </div>
    </div>
    
   
    
    </>




    
  );
}

export default Content;
