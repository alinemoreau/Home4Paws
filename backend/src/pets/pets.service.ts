import {
  Injectable,
  NotFoundException,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Pet } from './entities/pet.entity';
import { ILike, Repository } from 'typeorm';
import { CreatePetDto } from './dto/create-pet.dto';
import { UpdatePetDto } from './dto/update-pet.dto';
import { PetQueryDto } from './dto/pet-query.dto';
import { ReplacePetDto } from './dto/replace-pet.dto';
import { PetStatus } from '../common/enums/pet-status.enum';

@Injectable()
export class PetsService {
  constructor(
    @InjectRepository(Pet) private readonly petsRepository: Repository<Pet>,
  ) {}

  async findAll(query: PetQueryDto): Promise<Pet[]> {
    // LOOK INTO TOTAL AND PAGINATION
    const { species, status, search, offset = 0, limit = 10 } = query;
    let where: any = {};
    if (species) where.species = species;
    if (status) where.status = status;

    if (search) {
      const common = { ...(species && { species }), ...(status && { status }) };
      where = [
        { ...common, name: ILike(`%${search}%`) },
        { ...common, breed: ILike(`%${search}%`) },
      ];
    }

    const [items, total] = await this.petsRepository.findAndCount({
      where,
      skip: offset,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return items;
  }

  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Pet> {
    const pet = await this.petsRepository.findOne({ where: { id } });
    if (!pet) throw new NotFoundException('Pet not found');
    return pet;
  }

  async getWithAdoptions(@Param('id', ParseIntPipe) id: number) {
    const pet = await this.petsRepository.findOne({
      where: { id },
      relations: ['adoptions'],
      order: { adoptions: { createdAt: 'DESC' } as any },
    });

    if (!pet) throw new NotFoundException('Pet not found');
    return pet;
  }

  async create(createPetDto: CreatePetDto): Promise<Pet> {
    const pet = this.petsRepository.create(createPetDto);
    return this.petsRepository.save(pet);
  }

  async replace(id: number, dto: ReplacePetDto): Promise<Pet> {
    const pet = await this.petsRepository.preload({ id, ...dto });
    if (!pet) throw new NotFoundException('Pet not found');
    return this.petsRepository.save(pet);
  }

  async updatePartial(id: number, dto: UpdatePetDto): Promise<Pet> {
    const pet = await this.petsRepository.preload({ id, ...dto });
    if (!pet) throw new NotFoundException('Pet not found');
    return this.petsRepository.save(pet);
  }

  updateStatus(id: number, status: PetStatus) {
    return this.petsRepository.update(id, { status });
  }

  async delete(id: number): Promise<void> {
    const result = await this.petsRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException('Pet not found');
  }
}
