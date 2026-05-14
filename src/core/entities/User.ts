export interface IUser {
  id: string;
  name: string;
  email: string;
  bio: string;
  skills: string[];
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export class User implements IUser {
  constructor(
    public readonly id: string,
    public name: string,
    public email: string,
    public bio: string,
    public skills: string[],
    public socialLinks: IUser['socialLinks'],
    public readonly createdAt: Date,
    public updatedAt: Date
  ) {}

  updateBio(bio: string): void {
    if (bio.length > 500) {
      throw new Error('Bio must be less than 500 characters');
    }
    this.bio = bio;
    this.updatedAt = new Date();
  }

  addSkill(skill: string): void {
    if (!this.skills.includes(skill)) {
      this.skills.push(skill);
      this.updatedAt = new Date();
    }
  }

  toJSON(): IUser {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      bio: this.bio,
      skills: this.skills,
      socialLinks: this.socialLinks,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}