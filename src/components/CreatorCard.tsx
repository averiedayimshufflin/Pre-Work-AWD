import { useNavigate } from 'react-router-dom';
type Creator = {
name: string;
url: string;
description: string;
imageURL: string;
}
const CreatorCard = ({name, url, description, imageURL }: Creator ) => {
    const navigate = useNavigate();
  return (
   <article>
        <button className="edit-button" onClick={() => navigate(`/edit/${name}`)}>Edit</button>
        <div className="content" onClick={() => navigate(`/creator/${encodeURIComponent(name)}`)}>
            <img src={imageURL} alt={`${name}'s profile picture`} className="creator-image" />
            <h3 className="creator-name">{name}</h3>
            <p className="creator-description">{description}</p>
        </div>
        <a href={url} target="_blank" className="creator-link">Visit Profile</a>
    </article>
  );
};

export default CreatorCard;