export enum ProjectStatus {
  COMPLETED = 'completed',
  IN_PROGRESS = 'in-progress',
  PLANNED = 'planned'
}

export interface IProject {
  id: string;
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
  createdAt: Date;
  updatedAt: Date;
}

export class Project implements IProject {
  constructor(
    public readonly id: string,
    public title: string,
    public tagline: string,
    public description: string,
    public status: ProjectStatus,
    public techStack: string[],
    public skills: string[],
    public links: IProject['links'],
    public metrics: IProject['metrics'],
    public readonly createdAt: Date,
    public updatedAt: Date
  ) {}

  updateTitle(title: string): void {
    if (title.length < 3) {
      throw new Error('Title must be at least 3 characters');
    }
    this.title = title;
    this.updatedAt = new Date();
  }

  updateStatus(status: ProjectStatus): void {
    this.status = status;
    this.updatedAt = new Date();
  }

  addTech(tech: string): void {
    if (!this.techStack.includes(tech)) {
      this.techStack.push(tech);
      this.updatedAt = new Date();
    }
  }

  toJSON(): IProject {
    return {
      id: this.id,
      title: this.title,
      tagline: this.tagline,
      description: this.description,
      status: this.status,
      techStack: this.techStack,
      skills: this.skills,
      links: this.links,
      metrics: this.metrics,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}