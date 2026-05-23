import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AdoptionRequest } from './entities/adoption.entity';
import { DataSource, Repository } from 'typeorm';
import { PetsService } from '../pets/pets.service';
import { CreateAdoptionDto } from './dto/create-adoption.dto';
import { PetStatus } from '../common/enums/pet-status.enum';
import { AdoptionRequestStatus } from '../common/enums/adoption-request-status.enum';
import { UpdateAdoptionStatusDto } from './dto/update-adoption-status.dto';
import { Pet } from '../pets/entities/pet.entity';

type ListFilters = { petId?: number; status?: AdoptionRequestStatus };

@Injectable()
export class AdoptionsService {
  constructor(
    @InjectRepository(AdoptionRequest)
    private readonly adoptionsRepository: Repository<AdoptionRequest>,
    private readonly petsService: PetsService,
    private readonly dataSource: DataSource,
    @InjectRepository(Pet)
    private readonly petsRepository: Repository<Pet>,
  ) {}

  async create(createAdoptionDto: CreateAdoptionDto): Promise<AdoptionRequest> {
    const pet = await this.petsRepository.findOne({
      where: { id: createAdoptionDto.petId },
    });
    if (!pet) throw new NotFoundException('Pet not found');
    if (pet.status === PetStatus.ADOPTED) {
      throw new BadRequestException('This pet has already been adopted.');
    }

    const request = this.adoptionsRepository.create({
      ...createAdoptionDto,
      status: AdoptionRequestStatus.SUBMITTED,
    });

    const saved = await this.adoptionsRepository.save(request);

    if (pet.status === PetStatus.AVAILABLE) {
      await this.petsService.updateStatus(pet.id, PetStatus.PENDING);
    }

    return saved;
  }

  async findAll(filters: ListFilters = {}): Promise<AdoptionRequest[]> {
    const { petId, status } = filters;
    return this.adoptionsRepository.find({
      where: {
        ...(petId && { petId }),
        ...(status && { status }),
      },
      order: { createdAt: 'DESC' },
      relations: ['pet'],
    });
  }

  async findOne(id: number): Promise<AdoptionRequest> {
    const req = await this.adoptionsRepository.findOne({
      where: { id },
      relations: ['pet'],
    });
    if (!req) throw new NotFoundException('Adoption request not found');
    return req;
  }

  async updateStatus(
    id: number,
    updateAdoptionStatusDto: UpdateAdoptionStatusDto,
  ): Promise<AdoptionRequest> {
    const { status } = updateAdoptionStatusDto;

    return this.dataSource.transaction(async (manager) => {
      const reqRepo = manager.getRepository(AdoptionRequest);
      const petRepo = manager.getRepository(Pet);

      const request = await reqRepo.findOne({ where: { id } });
      if (!request) throw new NotFoundException('Adoption request not found');

      const pet = await petRepo.findOne({ where: { id: request.petId } });
      if (!pet) throw new NotFoundException('Pet not found');

      if (status === 'APPROVED') {
        if (pet.status === PetStatus.ADOPTED) {
          throw new BadRequestException('Pet already adopted');
        }

        request.status = AdoptionRequestStatus.APPROVED;
        pet.status = PetStatus.ADOPTED;

        await reqRepo.save(request);
        await petRepo.save(pet);

        await reqRepo
          .createQueryBuilder()
          .update(AdoptionRequest)
          .set({ status: AdoptionRequestStatus.REJECTED })
          .where('petId = :petId AND id != :id AND status = :status', {
            petId: pet.id,
            id: request.id,
            status: AdoptionRequestStatus.SUBMITTED,
          })
          .execute();

        return request;
      }

      request.status = AdoptionRequestStatus.REJECTED;
      await reqRepo.save(request);

      if (pet.status !== PetStatus.ADOPTED) {
        const remaining = await reqRepo.count({
          where: { petId: pet.id, status: AdoptionRequestStatus.SUBMITTED },
        });
        if (remaining === 0 && pet.status === PetStatus.PENDING) {
          pet.status = PetStatus.AVAILABLE;
          await petRepo.save(pet);
        }
      }

      return request;
    });
  }
}
