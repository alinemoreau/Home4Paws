import { Pet } from './pets/entities/pet.entity';
import { AdoptionRequest } from './adoptions/entities/adoption.entity';
import { PetSpecies } from './common/enums/pet-species.enum';
import { PetStatus } from './common/enums/pet-status.enum';
import { AdoptionRequestStatus } from './common/enums/adoption-request-status.enum';
import AppDataSource from './data-source';

async function seed() {
  await AppDataSource.initialize();
  console.log('✅ Database connected');

  const petRepo = AppDataSource.getRepository(Pet);
  const adoptionRepo = AppDataSource.getRepository(AdoptionRequest);

  await AppDataSource.query(
    'TRUNCATE TABLE adoption_requests, pets RESTART IDENTITY CASCADE',
  );
  console.log('🗑️ Cleared old data');

  const pets = await petRepo.save([
    petRepo.create({
      name: 'Bella',
      species: PetSpecies.DOG,
      breed: 'Labrador',
      status: PetStatus.AVAILABLE,
      age: 3,
      sex: 'F',
      size: 'MEDIUM',
      imageUrl: '/images/bella.jpg',
    }),
    petRepo.create({
      name: 'Simba',
      species: PetSpecies.CAT,
      breed: 'Persian',
      status: PetStatus.AVAILABLE,
      age: 2,
      sex: 'M',
      size: 'SMALL',
      imageUrl: '/images/simba.jpg',
    }),
    petRepo.create({
      name: 'Luna',
      species: PetSpecies.DOG,
      breed: 'Beagle',
      status: PetStatus.ADOPTED,
      age: 4,
      sex: 'F',
      size: 'SMALL',
      imageUrl: '/images/luna.jpg',
    }),
    petRepo.create({
      name: 'Kiwi',
      species: PetSpecies.BIRD,
      breed: 'Parrot',
      status: PetStatus.AVAILABLE,
      age: 1,
      sex: 'UNKNOWN',
      size: 'SMALL',
      imageUrl: '/images/kiwi.png',
    }),
    petRepo.create({
      name: 'Nibbles',
      species: PetSpecies.RABBIT,
      breed: 'Holland Lop',
      status: PetStatus.PENDING,
      age: 2,
      sex: 'M',
      size: 'SMALL',
      imageUrl: '/images/nibbles.jpg',
    }),
  ]);

  await adoptionRepo.save([
    adoptionRepo.create({
      petId: pets[0].id,
      applicantName: 'Alice',
      email: 'alice@example.com',
      phone: '555-1111',
    }),
    adoptionRepo.create({
      petId: pets[0].id,
      applicantName: 'Bob',
      email: 'bob@example.com',
      phone: '555-2222',
    }),
    adoptionRepo.create({
      petId: pets[1].id,
      applicantName: 'Charlie',
      email: 'charlie@example.com',
      phone: '555-3333',
    }),
    adoptionRepo.create({
      petId: pets[2].id,
      applicantName: 'Diana',
      email: 'diana@example.com',
      phone: '555-4444',
      status: AdoptionRequestStatus.APPROVED,
    }),
    adoptionRepo.create({
      petId: pets[2].id,
      applicantName: 'Ethan',
      email: 'ethan@example.com',
      phone: '555-5555',
      status: AdoptionRequestStatus.REJECTED,
    }),
  ]);

  console.log('🌱 Seed data inserted');
}

seed()
  .catch((err) => {
    console.error('❌ Seeding failed', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  });
