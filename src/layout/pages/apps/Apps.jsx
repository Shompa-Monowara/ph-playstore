
import { HashLoader } from 'react-spinners';
import AppCard from '../../conponents/Ui/AppCard';
import useApp from '../../Hooks/useApp';

const Apps = () => {
             const {apps, loading} = useApp ();
    
          console.log(apps, loading);
          
    return (
        
        <div className='container mx-auto my-20'>
            {/* Section header */}
             <div className="mb-8 text-center">
        <h2 className="font-bold text-4xl">All apps</h2>
        <p className="text-gray-600">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus
          reiciendis eos laborum tempore quis hic quod cupiditate, consequuntur
        </p>
      </div>
            {loading ? (
        <div className="flex justify-center items-center">
          <HashLoader color="#ad46ff" />
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {apps.map((app, ind) => {
            return <AppCard app={app} key={ind} />;
          })}
        </div>
      )}
        </div>
    );
};

export default Apps;