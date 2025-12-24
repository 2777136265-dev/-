
import { StudyResource, Subject, ResourceType } from './types';

export const MOCK_RESOURCES: StudyResource[] = [
  {
    id: 'c1',
    title: '计算机网络-期末复习提纲（学霸手打版）',
    description: '整理了谢希仁版教材的1-6章考点，包含所有的往年计算题真题分析。',
    subject: Subject.CS,
    type: ResourceType.PDF,
    size: '2.4MB',
    uploadDate: '2025-02-15',
    downloadCount: 42
  },
  {
    id: 'c2',
    title: '数字信号处理-实验报告模版(LaTeX)',
    description: '已经配好了所有的格式和引用，同学们只需要把实验图表填进去即可。',
    subject: Subject.CS,
    type: ResourceType.DOC,
    size: '1.5MB',
    uploadDate: '2025-02-10',
    downloadCount: 35
  },
  {
    id: 'c3',
    title: '经济学原理-上学期期末考试原题回访',
    description: '根据同学们记忆拼凑出的原题，仅供班级内部参考，请勿外传。',
    subject: Subject.ECONOMICS,
    type: ResourceType.IMAGE,
    size: '8.2MB',
    uploadDate: '2025-01-20',
    downloadCount: 56
  },
  {
    id: 'c4',
    title: '大学生英语六级-词汇速记思维导图',
    description: '分类记忆法，适合考前一周突击使用。',
    subject: Subject.ENGLISH,
    type: ResourceType.PDF,
    size: '12.0MB',
    uploadDate: '2025-02-18',
    downloadCount: 28
  },
  {
    id: 'c5',
    title: '概率论与数理统计-笔记及错题集',
    description: '涵盖了分布函数、中心极限定理等所有难点章节。',
    subject: Subject.MATH,
    type: ResourceType.NOTE,
    size: '15.6MB',
    uploadDate: '2025-02-05',
    downloadCount: 39
  }
];

export const MOCK_QUESTIONS: any[] = [];
