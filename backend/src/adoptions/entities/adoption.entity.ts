import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AdoptionRequestStatus } from '../../common/enums/adoption-request-status.enum';
import { Pet } from '../../pets/entities/pet.entity';

@Entity('adoption_requests')
export class AdoptionRequest {
  @PrimaryGeneratedColumn() id: number;

  @Column({ nullable: true }) userId?: number;
  @Column() applicantName: string;
  @Column() email: string;
  @Column() phone: string;
  @Column({ type: 'text', nullable: true }) householdInfo?: string;
  @Column({ type: 'text', nullable: true }) message?: string;

  @Column({
    type: 'enum',
    enum: AdoptionRequestStatus,
    default: AdoptionRequestStatus.SUBMITTED,
  })
  status: AdoptionRequestStatus;

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;

  @Column() petId: number;

  @ManyToOne(() => Pet, (pet) => pet.adoptions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'petId' })
  pet: Pet;
}
