type PetCardProps = {
  id: number;
  name: string;
  species: string;
  breed: string;
  sex: string;
  status: string;
  age: number;
  imageUrl: string;
  onAdopt: (petId: number) => void;
};

export default function PetCard({ id, name, species, breed, sex, status, age, imageUrl, onAdopt }: PetCardProps) {
  return (
    <div className="pet-card">
      <img src={imageUrl} alt={name} className="pet-image" />
      <h2>{name}</h2>
      <p><strong>Species:</strong> {species}</p>
      <p><strong>Breed:</strong> {breed}</p>
      <p><strong>Sex:</strong> {sex}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Status:</strong> {status}</p>
      <button onClick={() => onAdopt(id)} disabled={status !== 'AVAILABLE'}>
        {status === 'AVAILABLE' ? 'Adopt Me' : 'Not Available'}
      </button>
    </div>
  );
}
