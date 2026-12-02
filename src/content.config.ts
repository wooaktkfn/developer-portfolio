import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const nonempty = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const tags = z.array(nonempty).min(1).refine((values) => new Set(values).size === values.length, '중복 태그');
const date = z.iso.date();
const common = {
  title: nonempty,
  description: nonempty,
  tags,
  publication: z.enum(['approved', 'review']),
};

export const schemas = {
  projects: z.object({
    ...common,
    type: z.enum(['실무 프로젝트', '개인 프로젝트', '개발 도구', '게임', '기술 연구', '기술 실험']),
    status: z.enum(['프리릴리스', '프로토타입', '릴리스', '유지보수', '로컬 검증', '구현 확인']),
    focus: z.enum(['응용 소프트웨어', '업무 자동화', '웹 개발']),
    featured: z.number().int().positive().optional(),
    source: z.url({ protocol: /^https$/ }).optional(),
    period: nonempty.optional(),
    summary: z.array(nonempty).min(3).max(5),
    environment: nonempty.optional(),
    outcome: nonempty.optional(),
    contribution: z.object({
      role: nonempty,
      scope: z.array(nonempty).min(1),
      period: nonempty.optional(),
      collaboration: nonempty.optional(),
      ai: nonempty.optional(),
    }).strict().optional(),
    visual: id.optional(),
    media: z.array(z.object({
      file: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*\.(svg|webp|png)$/),
      kind: z.enum(['개념도', '기존 실행 화면', '합성 예시']),
      alt: nonempty,
      caption: nonempty,
      width: z.number().int().positive().max(8192),
      height: z.number().int().positive().max(8192),
    }).strict()).min(1).max(4).optional(),
  }).strict(),
  blog: z.object({
    ...common, date, updated: date.optional(),
    topic: z.enum(['C#과 시스템 설계', '검증과 배포', '웹과 그래픽']).optional(),
    project: id.optional(), related: z.array(id).default([]),
  }).strict(),
};
function filenameId({ entry }: { entry: string }) {
  const name = entry.replace(/\.md$/, '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) throw new Error('파일명은 소문자 kebab-case: ' + entry);
  return name;
}

export const collections = {
  projects: defineCollection({ loader: glob({ base: './src/content/projects', pattern: '*.md', generateId: filenameId }), schema: schemas.projects }),
  blog: defineCollection({ loader: glob({ base: './src/content/blog', pattern: '*.md', generateId: filenameId }), schema: schemas.blog }),
};
