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
    title: 'Kinh nghiệm vượt Chướng ngại Chuyên sâu trong Đánh giá Giữa kỳ I Toán 10',
    content:
      'Mình vừa hoàn thành kỳ Đánh giá Giữa kỳ I Toán 10. Kinh nghiệm là ở 2 câu đầu nên chọn Giải chuẩn để tích đủ 2 Điểm tập trung, khi gặp Chướng ngại Chuyên sâu thì chuyển sang Giải nâng cao để vượt qua nhanh và tối ưu điểm đánh giá.',
    formula: '\\text{Hiệu quả}_{\\text{Nâng cao}} = \\text{Chỉ số Tư duy} \\times 1{,}8 \\times (1 + 0{,}1 \\times \\text{Mạch đúng})',
    likedByEmails: ['linh.tran@aetheria.edu', 'nam.pham@aetheria.edu'],
    comments: [
      {
        id: 'cmt_seed_01',
        authorEmail: 'linh.tran@aetheria.edu',
        authorName: 'Thảo Linh',
        authorRole: 'STUDENT',
        authorLevel: 5,
        content: 'Cảm ơn bạn, mình áp dụng giữ 2 Điểm tập trung cho phần câu hỏi vận dụng thấy hiệu quả hơn hẳn!',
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
    title: 'Tóm tắt công thức Giới hạn dãy số & Logarit (Ôn Cuối kỳ I – Giữa kỳ II Toán 11)',
    content:
      'Khi tính giới hạn phân thức hữu tỉ theo n, chia cả tử và mẫu cho lũy thừa bậc cao nhất của n. Với biểu thức Logarit, luôn kiểm tra điều kiện xác định và đưa về cùng cơ số trước khi biến đổi.',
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
    title: 'Hệ thống hóa Tích phân & Mặt phẳng Oxyz cho Chế độ Ôn tập Liên tục Toán 12',
    content:
      'Trong các chặng ôn tập Toán 12 rất thường gặp nguyên hàm hàm lũy thừa và xác định vectơ pháp tuyến của mặt phẳng. Chỉ cần nắm chắc hệ số đứng trước x, y, z chính là tọa độ vectơ pháp tuyến n = (A; B; C).',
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
    title: 'Chế độ Ôn tập Liên tục và Huy hiệu 4 kỳ học rất hữu ích',
    message:
      'Phần ôn tập liên tục theo chặng giúp mình rèn phản xạ giải bài Toán khá tốt, mong nhóm sớm mở thêm môn Vật lý 10–12.',
    status: 'REVIEWING',
    adminReply: 'Cảm ơn Thảo Linh! Nhóm đang biên soạn học liệu và ngân hàng câu hỏi Vật lý 10–12 cho đợt cập nhật sắp tới.',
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
  systemAnnouncement: string;

  createPost: (input: CreatePostInput) => void;
  toggleLikePost: (postId: string, userEmail: string) => void;
  addComment: (input: CreateCommentInput) => void;
  deletePost: (postId: string) => void;
  deleteComment: (postId: string, commentId: string) => void;

  submitFeedback: (input: SubmitFeedbackInput) => void;
  updateFeedbackStatus: (feedbackId: string, status: FeedbackStatus) => void;
  replyFeedback: (feedbackId: string, replyText: string) => void;
  deleteFeedback: (feedbackId: string) => void;

  setSystemAnnouncement: (text: string) => void;
}

export const useCommunityStore = create<CommunityStoreState>()(
  persist(
    (set) => ({
      posts: SEED_POSTS,
      feedbacks: SEED_FEEDBACKS,
      systemAnnouncement: '',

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

      deleteComment: (postId, commentId) =>
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id !== postId
              ? p
              : { ...p, comments: p.comments.filter((c) => c.id !== commentId) },
          ),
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

      setSystemAnnouncement: (text) =>
        set({
          systemAnnouncement: text.trim(),
        }),
    }),
    {
      name: 'studyverse_community_v2',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
