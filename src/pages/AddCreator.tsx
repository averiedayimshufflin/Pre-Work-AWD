import supabase from "../client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function AddCreator() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [imageURL, setImageURL] = useState("");

  const addCreator = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!name || !url || !description) {
        alert("Please fill in all required fields.");
        return;
    }
    const { data, error } = await supabase
      .from("creators")
      .insert([
        {
          name,
          url,
          description,
          imageURL: imageURL || null,
        },
      ]);

    if (error) {
      console.error("Error adding creator:", error);
      return;
    }

    console.log("Added:", data);

    navigate("/");
  };

     return (
    <form onSubmit={addCreator}>
      <h2>Add Creator</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        placeholder="Image URL (optional)"
        value={imageURL}
        onChange={(e) => setImageURL(e.target.value)}
      />

      <button type="submit">Add Creator</button>
    </form>
  );
}


export default AddCreator;