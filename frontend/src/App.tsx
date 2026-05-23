import { useEffect, useState } from 'react';
import PetCard from './PetCard';
import AdoptDialog from './AdoptDialog';
import { getPets } from './api';
import './App.css';

type Pet = {
  id: number;
  name: string;
  species: string;
  breed: string;
  sex: string;
  status: string;
  age: number;
  imageUrl: string;
};

export default function App() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  async function fetchPets() {
    setLoading(true);
    try {
      const data = await getPets();
      setPets(Array.isArray(data) ? data : data.items ?? []);
    } catch (err) {
      console.error(err);
      alert('Error fetching pets');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchPets(); }, []);

  return (
    <div className="app-container">
      <h1>🐾 Home4Paws</h1>

      <button onClick={fetchPets} disabled={loading}>
        {loading ? 'Loading…' : 'Refresh'}
      </button>

      <div className="pet-list">
        {pets.map((pet) => (
          <PetCard
            key={pet.id}
            id={pet.id}
            name={pet.name}
            species={pet.species}
            breed={pet.breed || '-'}
            sex={pet.sex} 
            status={pet.status}
            age={pet.age}
            imageUrl={pet.imageUrl}
            onAdopt={(id) => {
              const p = pets.find((x) => x.id === id) || null;
              if (p) setSelectedPet(p);
            }}
          />
        ))}
      </div>

      {selectedPet && (
        <AdoptDialog
          pet={selectedPet}
          onClose={() => setSelectedPet(null)}
          onSuccess={() => {
            fetchPets();
          }}
        />
      )}
    </div>
  );
}
