import React from 'react';
import { Link } from 'react-router';

const AppCard = ({app}) => {
    return (
        <Link to ={`/apps/${app.id}`}  className="card bg-base-100  shadow-sm">
  <figure >
    <img
      src={app.image}
      className='h-[200px]  w-auto'
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{app.title}</h2>
      <div className='flex justify-between items-center gap-4'>
         <span>{app.downloads}</span>
          
      </div>
  </div>
</Link> 
    );
};

export default AppCard;