import LoaderUI from "../ui/LoaderUI";

type LoaderProps = {
  id: string;
  titre: string;
};

function Loader({ id, titre }: LoaderProps) {
  return (
    <LoaderUI
      id={id}
      titre={titre}
    />
  );
}

export default Loader;
