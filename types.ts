
export enum Subject {
  MATH = '高等数学',
  ENGLISH = '大学英语',
  CS = '计算机科学',
  ECONOMICS = '经济管理',
  POSTGRAD = '考研/考证',
  GENERAL = '通识/公共',
  OTHER = '专业课/其他'
}

export enum ResourceType {
  PDF = 'PDF',
  DOC = 'Word',
  IMAGE = '图片',
  NOTE = '笔记/讲义'
}

export interface StudyResource {
  id: string;
  title: string;
  description: string;
  subject: Subject;
  type: ResourceType;
  size: string;
  uploadDate: string;
  downloadCount: number;
}

export enum Difficulty {
  EASY = '入门',
  MEDIUM = '进阶',
  HARD = '专业/挑战'
}

export interface Question {
  id: string;
  title: string;
  subject: Subject;
  difficulty: Difficulty;
  options: string[];
  answer: number;
  explanation: string;
}
