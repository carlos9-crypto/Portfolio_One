import { Project } from '../../../core/entities/Project';
import { IRepository } from '../../../core/interfaces/IRepository';

export class GetProjects {
  constructor(private readonly projectRepository: IRepository<Project>) {}

  async execute(): Promise<Project[]> {
    return await this.projectRepository.findAll();
  }
}