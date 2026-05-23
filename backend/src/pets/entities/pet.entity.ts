import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { PetSpecies } from '../../common/enums/pet-species.enum';
import { PetStatus } from '../../common/enums/pet-status.enum';
import { AdoptionRequest } from '../../adoptions/entities/adoption.entity';

@Entity('pets')
export class Pet {
  @PrimaryGeneratedColumn() id: number;
  @Column() name: string;
  @Column({ type: 'enum', enum: PetSpecies }) species: PetSpecies;
  @Column({ nullable: true }) breed?: string;
  @Column('int') age: number;
  @Column() sex: string;
  @Column() size: string;
  @Column() imageUrl: string;
  @Column({ type: 'text', nullable: true }) description?: string;
  @Column({ nullable: true }) photoUrl?: string;
  @Column({ type: 'enum', enum: PetStatus, default: PetStatus.AVAILABLE })
  status: PetStatus;

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;

  @OneToMany(() => AdoptionRequest, (adoption) => adoption.pet, {
    cascade: false,
  })
  adoptions: AdoptionRequest[];
}
