import { useNavigate, useParams } from "react-router";
import supabase from "../client";
import { useEffect, useState } from "react";
const ViewCreator = () => {
  const {name} = useParams();
    const navigate = useNavigate();
   const [creator, setCreator] = useState<any>(null)

  useEffect(() => {
    const fetchData = async () => {

        const { data, error } = await supabase
        .from("creators")
        .select("*")
        .eq("name", name)
        .single();
        if (error) {
          console.error("Error fetching data:", error);
        } else {
         setCreator(data);
        }
      
    };
    fetchData();
  }, [name]);

  if(!creator) {
    return <p>Loading...</p>
  }
  return (
    <div>
      <h1>{creator.name}</h1>
      <p>{creator.description}</p>
      <img src={creator.imageURL} alt={creator.name} />
      <button onClick={() => navigate(`/edit/${creator.name}`)}>Edit</button>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
};

export default ViewCreator;