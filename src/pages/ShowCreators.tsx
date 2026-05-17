import supabase from "../client";
import { useEffect, useState } from "react";
import CreatorCard from "../components/CreatorCard";
const ShowCreator = () => {
const [creators, setCreators] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data, error } = await supabase.from('creators').select('*')
                if (error) {
                    console.error('Error fetching data:', error)
                } else {
                    setCreators(data)
                }
            } catch (error) {
                console.error('Error fetching data:', error)
            }
        }
        fetchData()
    }, [])
    if(!creators) {
  return <p>Loading...</p>
};
return (
    <div>
      {creators.length === 0 ? (
        <p>No content creators found.</p>
      ) : (
        creators.map((creator) => (
          <CreatorCard key={creator.name} name={creator.name} url={creator.url} description={creator.description} imageURL={creator.imageURL} />
        ))
      )}
    </div>
  );
  }



export default ShowCreator;