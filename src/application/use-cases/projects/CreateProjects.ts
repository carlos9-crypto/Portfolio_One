import { Project, ProjectStatus } from '../../../core/entities/Project';
import { IRepository } from '../../../core/interfaces/IRepository';

export interface CreateProjectDTO {
  title: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  techStack: string[];
  skills: string[];
  links: {
    demo?: string;
    repo?: string;
    docs?: string;
  };
  metrics: {
    linesOfCode: number;
    timeSpent: string;
    performanceGain?: string;
  };
}

export class CreateProject {
  constructor(private readonly projectRepository: IRepository<Project>) {}

  async execute(dto: CreateProjectDTO): Promise<Project> {
    // Validation
    if (dto.title.length < 3) {
      throw new Error('Title must be at least 3 characters');
    }

    if (dto.description.length < 10) {
      throw new Error('Description must be at least 10 characters');
    }

    const project = new Project(
      crypto.randomUUID(),
      dto.title,
      dto.tagline,
      dto.description,
      dto.status,
      dto.techStack,
      dto.skills,
      dto.links,
      dto.metrics,
      new Date(),
      new Date()
    );

    return await this.projectRepository.save(project);
  }
}