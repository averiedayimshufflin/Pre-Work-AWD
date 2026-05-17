
import {useNavigate } from 'react-router-dom';
import ShowCreator from './ShowCreators.js';



const Homepage = () => {
      const navigate = useNavigate();


 return (
  
  <>
    <ShowCreator />
    <div>
      <button id="myButton" onClick={() => navigate('/add')}>Add Creator</button>
    </div>
  </>
  );
};

export default Homepage;