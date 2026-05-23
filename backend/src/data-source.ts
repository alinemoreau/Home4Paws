import { DataSource } from 'typeorm';
import { Pet } from './pets/entities/pet.entity';
import { AdoptionRequest } from './adoptions/entities/adoption.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'home4paws_user',
  password: 'home4paws_pass',
  database: 'home4paws_db',
  entities: [Pet, AdoptionRequest],
});

AppDataSource.initialize()
  .then(() => {
    console.log('Data Source has been initialized!');
  })
  .catch((err) => {
    console.error('Error during Data Source initialization', err);
  });

export default AppDataSource;
