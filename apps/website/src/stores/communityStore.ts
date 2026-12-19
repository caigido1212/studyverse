'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  CommunityPost,
  FeedbackCategory,
  FeedbackItem,
  FeedbackStatus,
} from '@studyverse/shared';

const now = Date.now();
const daysAgoIso = (days: number) => new Date(now - days * 24 * 60 * 60 * 1000).toISOString();

const SEED_POSTS: CommunityPost[] = [
  {
    id: 'post_seed_01',
    authorEmail: 'huy.nguyen@aetheria.edu',
    authorName: 'Gia Huy',
    authorRole: 'STUDENT',
    authorLevel: 6,
    authorBadgeCount: 5,
    gradeLevel: 10,
    category: 'BOSS_TIP',
    title: 'Mẹo phá Khiên Hỗn Loạn Boss SS1 Toán 10 chỉ trong 1 lượt',
    content:
      'Mình vừa qua Boss Bóng Ma Mệnh Đề (SS1). Mẹo là 2 lượt đầu dùng Strike để tích đủ 2 Focus, đợi Boss tụt dưới 45% HP bật Khiên Hỗn Loạn rồi tung Overdrive là phá luôn 2 lớp khiên + làm choáng Boss!',
    formula: '\\text{Damage}_{\\text{Overdrive}} = \\text{ATK} \\times 1.8 \\times (1 + 0.1 \\times \\text{Combo})',
    likedByEmails: ['linh.tran@aetheria.edu', 'nam.pham@aetheria.edu'],
    comments: [
      {
        id: 'cmt_seed_01',
        authorEmail: 'linh.tran@aetheria.edu',
        authorName: 'Thảo Linh',
        authorRole: 'STUDENT',
        authorLevel: 5,
        content: 'Cảm ơn bạn, mình áp dụng giữ 2 Focus phá khiên xong đánh lượt kế tiếp x1.5 DMG qua luôn!',
        createdAt: daysAgoIso(1),
      },
    ],
    createdAt: daysAgoIso(2),
  },
  {
    id: 'post_seed_02',
    authorEmail: 'linh.tran@aetheria.edu',
    authorName: 'Thảo Linh',
    authorRole: 'STUDENT',
    authorLevel: 5,
    authorBadgeCount: 4,
    gradeLevel: 11,
    category: 'FORMULA',
    title: 'Tóm tắt nhanh công thức Giới hạn dãy số & Logarit (Ôn SS2 – SS3 Toán 11)',
    content:
      'Khi gặp giới hạn phân thức bậc nhất/bậc hai của n, cứ chia cả tử và mẫu cho lũy thừa bậc cao nhất của n. Với Logarit nhớ đổi về cùng cơ số trước khi trừ hoặc cộng nhé!',
    formula: '\\lim_{n \\to +\\infty} \\frac{an + b}{cn + d} = \\frac{a}{c}, \\qquad \\log_a(a^k) = k',
    likedByEmails: ['huy.nguyen@aetheria.edu'],
    comments: [],
    createdAt: daysAgoIso(3),
  },
  {
    id: 'post_seed_03',
    authorEmail: 'nam.pham@aetheria.edu',
    authorName: 'Hoàng Nam',
    authorRole: 'STUDENT',
    authorLevel: 8,
    authorBadgeCount: 7,
    gradeLevel: 12,
    category: 'SUMMARY',
    title: 'Tổng hợp nhanh Tích phân & Mặt phẳng Oxyz để cày Endless Toán 12',
    content:
      'Trong Endless Toán 12 rất hay hỏi nguyên hàm lũy thừa và vectơ pháp tuyến của mặt phẳng. Chỉ cần nhớ hệ số đứng trước x, y, z chính là tọa độ vectơ pháp tuyến n = (A; B; C).',
    formula: '\\int_a^b x^n\\,dx = \\left.\\frac{x^{n+1}}{n+1}\\right|_a^b \\quad (n \\neq -1)',
    likedByEmails: ['huy.nguyen@aetheria.edu', 'linh.tran@aetheria.edu', 'an.le@aetheria.edu'],
    comments: [],
    createdAt: daysAgoIso(5),
  },
];

const SEED_FEEDBACKS: FeedbackItem[] = [
  {
    id: 'fb_seed_01',
    authorEmail: 'linh.tran@aetheria.edu',
    authorName: 'Thảo Linh',
    category: 'FEATURE',
    rating: 5,
    title: 'Rất thích chế độ Endless và Huy hiệu 4 mùa thi!',
    message:
      'Chế độ Endless ôn Toán rất cuốn, mong nhóm sớm mở thêm môn Vật lý 10–12 để bọn mình cày song song với Toán.',
    status: 'REVIEWING',
    adminReply: 'Cảm ơn Thảo Linh! Đội ngũ đang chuẩn bị bộ câu hỏi Vật lý 10–12 chuẩn KaTeX cho đợt mở khóa kế tiếp.',
    createdAt: daysAgoIso(2),
  },
];

export interface LeaderboardPeerSeed {
  email: string;
  displayName: string;
  gradeLevel: 10 | 11 | 12;
  level: number;
  bestEndlessWave: number;
  badgesByPeriod: {
    WEEK: number;
    MONTH: number;
    SEASON: number;
    ALL_TIME: number;
  };
}

export const COMMUNITY_LEADERBOARD_PEERS: LeaderboardPeerSeed[] = [
  {
    email: 'nam.pham@aetheria.edu',
    displayName: 'Hoàng Nam',
    gradeLevel: 12,
    level: 8,
    bestEndlessWave: 9,
    badgesByPeriod: { WEEK: 3, MONTH: 6, SEASON: 9, ALL_TIME: 12 },
  },
  {
    email: 'huy.nguyen@aetheria.edu',
    displayName: 'Gia Huy',
    gradeLevel: 10,
    level: 6,
    bestEndlessWave: 6,
    badgesByPeriod: { WEEK: 2, MONTH: 5, SEASON: 7, ALL_TIME: 9 },
  },
  {
    email: 'linh.tran@aetheria.edu',
    displayName: 'Thảo Linh',
    gradeLevel: 11,
    level: 5,
    bestEndlessWave: 5,
    badgesByPeriod: { WEEK: 2, MONTH: 4, SEASON: 6, ALL_TIME: 7 },
  },
  {
    email: 'an.le@aetheria.edu',
    displayName: 'Khánh An',
    gradeLevel: 10,
    level: 4,
    bestEndlessWave: 4,
    badgesByPeriod: { WEEK: 1, MONTH: 3, SEASON: 4, ALL_TIME: 5 },
  },
  {
    email: 'vy.do@aetheria.edu',
    displayName: 'Phương Vy',
    gradeLevel: 11,
    level: 3,
    bestEndlessWave: 3,
    badgesByPeriod: { WEEK: 1, MONTH: 2, SEASON: 3, ALL_TIME: 4 },
  },
];

interface CreatePostInput {
  authorEmail: string;
  authorName: string;
  authorRole: 'STUDENT' | 'ADMIN';
  authorLevel: number;
  authorBadgeCount: number;
  gradeLevel: 10 | 11 | 12;
  category: CommunityPost['category'];
  title: string;
  content: string;
  formula?: string;
}

interface CreateCommentInput {
  postId: string;
  authorEmail: string;
  authorName: string;
  authorRole: 'STUDENT' | 'ADMIN';
  authorLevel: number;
  content: string;
}

interface SubmitFeedbackInput {
  authorEmail: string;
  authorName: string;
  category: FeedbackCategory;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  message: string;
}

interface CommunityStoreState {
  posts: CommunityPost[];
  feedbacks: FeedbackItem[];

  createPost: (input: CreatePostInput) => void;
  toggleLikePost: (postId: string, userEmail: string) => void;
  addComment: (input: CreateCommentInput) => void;
  deletePost: (postId: string) => void;

  submitFeedback: (input: SubmitFeedbackInput) => void;
  updateFeedbackStatus: (feedbackId: string, status: FeedbackStatus) => void;
  replyFeedback: (feedbackId: string, replyText: string) => void;
  deleteFeedback: (feedbackId: string) => void;
}

export const useCommunityStore = create<CommunityStoreState>()(
  persist(
    (set) => ({
      posts: SEED_POSTS,
      feedbacks: SEED_FEEDBACKS,

      createPost: (input) =>
        set((state) => ({
          posts: [
            {
              id: `post_${Date.now()}`,
              authorEmail: input.authorEmail,
              authorName: input.authorName,
              authorRole: input.authorRole,
              authorLevel: input.authorLevel,
              authorBadgeCount: input.authorBadgeCount,
              gradeLevel: input.gradeLevel,
              category: input.category,
              title: input.title.trim(),
              content: input.content.trim(),
              formula: input.formula?.trim() || undefined,
              likedByEmails: [],
              comments: [],
              createdAt: new Date().toISOString(),
            },
            ...state.posts,
          ],
        })),

      toggleLikePost: (postId, userEmail) =>
        set((state) => {
          const email = userEmail.toLowerCase();
          return {
            posts: state.posts.map((post) => {
              if (post.id !== postId) return post;
              const alreadyLiked = post.likedByEmails.includes(email);
              return {
                ...post,
                likedByEmails: alreadyLiked
                  ? post.likedByEmails.filter((e) => e !== email)
                  : [...post.likedByEmails, email],
              };
            }),
          };
        }),

      addComment: (input) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id !== input.postId
              ? post
              : {
                  ...post,
                  comments: [
                    ...post.comments,
                    {
                      id: `cmt_${Date.now()}`,
                      authorEmail: input.authorEmail,
                      authorName: input.authorName,
                      authorRole: input.authorRole,
                      authorLevel: input.authorLevel,
                      content: input.content.trim(),
                      createdAt: new Date().toISOString(),
                    },
                  ],
                },
          ),
        })),

      deletePost: (postId) =>
        set((state) => ({
          posts: state.posts.filter((p) => p.id !== postId),
        })),

      submitFeedback: (input) =>
        set((state) => ({
          feedbacks: [
            {
              id: `fb_${Date.now()}`,
              authorEmail: input.authorEmail,
              authorName: input.authorName,
              category: input.category,
              rating: input.rating,
              title: input.title.trim(),
              message: input.message.trim(),
              status: 'NEW',
              createdAt: new Date().toISOString(),
            },
            ...state.feedbacks,
          ],
        })),

      updateFeedbackStatus: (feedbackId, status) =>
        set((state) => ({
          feedbacks: state.feedbacks.map((fb) =>
            fb.id === feedbackId ? { ...fb, status } : fb,
          ),
        })),

      replyFeedback: (feedbackId, replyText) =>
        set((state) => ({
          feedbacks: state.feedbacks.map((fb) =>
            fb.id === feedbackId
              ? { ...fb, adminReply: replyText.trim(), status: fb.status === 'NEW' ? 'REVIEWING' : fb.status }
              : fb,
          ),
        })),

      deleteFeedback: (feedbackId) =>
        set((state) => ({
          feedbacks: state.feedbacks.filter((fb) => fb.id !== feedbackId),
        })),
    }),
    {
      name: 'studyverse_community_v1',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
