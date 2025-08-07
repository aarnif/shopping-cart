import { useMatch } from "react-router";

const Artwork = () => {
  const match = useMatch("/artworks/:id");
  const id = match?.params.id;

  return <div data-testid={`artwork-${id}`}>Artwork with ID: {id}</div>;
};

export default Artwork;
