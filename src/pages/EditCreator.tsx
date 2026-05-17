import { useEffect, useState } from "react";
import supabase from "../client";
import { useNavigate, useParams} from "react-router-dom";
const EditCreator = () => {
  const {name: nameParam} = useParams()
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [imageURL, setImageURL] = useState("");

    useEffect(() => {
    const fetchCreator = async () => {
      const { data, error } = await supabase
        .from("creators")
        .select("*")
        .eq("name", nameParam)
        .single();

      if (error) {
        console.error(error);
        return;
      }

      setName(data.name);
      setUrl(data.url);
      setDescription(data.description);
      setImageURL(data.imageURL || "");
    };

    fetchCreator();
  }, [nameParam]);
  
function handleDelete() {
    if (window.confirm("Are you sure you want to delete this creator?")) {
      supabase
        .from("creators")
        .delete()
        .eq("name", nameParam)
        .then(({ error }) => {
          if (error) {
            console.error("Error deleting creator:", error);
          } else {
            navigate("/");
          }
        });
      }
    }
    function handleUpdate(e: React.FormEvent) {
  e.preventDefault()

  supabase
    .from("creators")
    .update({
      name,
      url,
      description,
      imageURL
    })
    .eq("name", nameParam)
    .then(({ error }) => {
      if (error) console.error(error)
      else navigate("/")
    })
}
  return (
    <>
   <form onSubmit={handleUpdate}>
    <h2> Edit Creator</h2>
    <input value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />

      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
         placeholder="URL"
      />
      <input
      value ={description}
      onChange={(e) => setDescription(e.target.value)}
      placeholder="Description"
      />
      <input
        value={imageURL}
        onChange={(e) => setImageURL(e.target.value)}
        placeholder="Image URL (optional)"
      /> 
      <button type="submit">Save Changes</button>
   </form>
   <button onClick={()=> handleDelete()}>Delete Creator</button>
   <button onClick={() => navigate(-1)}>Go Back</button>
   </>
  );
};

export default EditCreator;