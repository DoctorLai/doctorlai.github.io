import { describe, expect, it } from 'vitest';
import { joinChinese, searchTerm, splitChinese } from '../../src/lib/search';

describe('splitChinese', () => {
  /** The words Pagefind finds, without the word joiners that mark the added spaces. */
  const words = (html: string) =>
    splitChinese(html)
      .replace(/<[^>]*>/g, '')
      .replaceAll('\u2060', '')
      .split(' ');

  it.each([
    ['学习Python课程', ['学', '习', 'Python', '课', '程']],
    ['链表，队列 (stack)', ['链', '表', '，', '队', '列', '(stack)']],
    ['讲到了<a href="/x">停机</a>问题', ['讲', '到', '了', '停', '机', '问', '题']],
    ['Plain English text', ['Plain', 'English', 'text']],
  ])('separates the characters of %s', (html, expected) => {
    expect(words(html)).toEqual(expected);
  });

  it('leaves the end of a paragraph alone, so that Pagefind can end the sentence there', () => {
    expect(splitChinese('<p>树</p><p>A tree</p>')).toBe('<p>树</p><p>A tree</p>');
  });
});

describe('joinChinese', () => {
  it.each(['数学归纳法简介(数列求和，数列平方和)', '归并排序简介 (Python 递归合并)', '赖智华 · Zhihua Lai'])(
    'restores %s exactly',
    (text) => {
      expect(joinChinese(splitChinese(text))).toBe(text);
    },
  );

  it('joins characters that Pagefind has highlighted', () => {
    const excerpt = splitChinese('求二叉树的深度').replace(/[二叉树]\u2060/g, '<mark>$&</mark>');
    expect(joinChinese(excerpt)).toBe('求<mark>二</mark><mark>叉</mark><mark>树</mark>的深度');
  });
});

describe('searchTerm', () => {
  it.each([
    ['  recursion ', 'recursion'],
    ['二叉树', '"二 叉 树"'],
    ['树', '树'],
    ['动态规划 背包', '动 态 规 划 背 包'],
    ['Python课程', 'Python 课 程'],
    ['“two sum”', '"two sum"'],
  ])('turns %j into %j', (query, term) => {
    expect(searchTerm(query)).toBe(term);
  });
});
