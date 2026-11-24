import { useState, type FormEvent } from 'react';
import { Bookmark, Heart, MessageCircle, X } from 'lucide-react';
import {
  STUDIO_INFO,
  type SeasonId,
  type SocialPlatform,
  type SocialPost,
} from '../data/catalog';
import { SafeImage } from './SafeImage';

interface SocialFeedViewProps {
  posts: SocialPost[];
  likedPostIds: string[];
  savedPostIds: string[];
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onAddComment: (postId: string, author: string, text: string) => void;
  onOrderPreset: (preset: {
    tierId: string;
    flavourId: string;
    finishId: string;
    seasonId: SeasonId;
    styleNote?: string;
  }) => void;
}

const PLATFORMS: SocialPlatform[] = ['All', 'Instagram', 'TikTok', 'Facebook'];

export function SocialFeedView({
  posts,
  likedPostIds,
  savedPostIds,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onOrderPreset,
}: SocialFeedViewProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>('All');
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState('');

  const visiblePosts =
    selectedPlatform === 'All'
      ? posts
      : posts.filter((post) => post.platform === selectedPlatform);

  const activePost = activePostId ? posts.find((p) => p.id === activePostId) ?? null : null;

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activePost) return;
    if (commentText.trim().length < 2) {
      setCommentError('Please write a short comment before posting.');
      return;
    }
    onAddComment(activePost.id, commentAuthor.trim() || 'Cake Enthusiast', commentText.trim());
    setCommentAuthor('');
    setCommentText('');
    setCommentError('');
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 md:pt-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E2DD]">
        <div>
          <p className="text-sm text-[#5E5A56]">Integrated Social Feed · {STUDIO_INFO.instagram}</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-medium text-[#1A1817]">
            Fresh From Our Studio Channels
          </h1>
          <p className="mt-3 text-base text-[#5E5A56] max-w-2xl">
            Daily oven previews, seasonal floral styling, and behind-the-bench reels from our
            Instagram, TikTok, and Facebook pages. Tap any post to comment or commission a similar
            cake.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter social posts by platform"
          className="inline-flex flex-wrap gap-1 p-1 bg-[#F4F3F1] rounded-sm self-start md:self-auto"
        >
          {PLATFORMS.map((platform) => {
            const isSelected = selectedPlatform === platform;
            return (
              <button
                key={platform}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedPlatform(platform)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#1A1817] shadow-xs'
                    : 'text-[#5E5A56] hover:text-[#1A1817]'
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visiblePosts.map((post) => {
          const isLiked = likedPostIds.includes(post.id);
          const isSaved = savedPostIds.includes(post.id);
          const likeCount = post.likes + (isLiked ? 1 : 0);

          return (
            <article
              key={post.id}
              className="bg-white border border-[#E5E2DD] rounded-sm overflow-hidden flex flex-col"
            >
              <div className="px-5 py-3.5 border-b border-[#E5E2DD] flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#1A1817]">{post.handle}</span>
                <span className="text-[#5E5A56]">
                  {post.platform} · {post.dateLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActivePostId(post.id)}
                aria-label={`Open ${post.platform} post from ${post.dateLabel}`}
                className="aspect-[4/3] bg-[#F4F3F1] overflow-hidden cursor-pointer text-left"
              >
                <SafeImage
                  src={post.image}
                  alt={post.alt}
                  fallbackTitle={post.handle}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </button>

              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E5E2DD]/70">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        aria-pressed={isLiked}
                        aria-label={`${isLiked ? 'Unlike' : 'Like'} post from ${post.dateLabel}`}
                        onClick={() => onToggleLike(post.id)}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                          isLiked ? 'text-[#6B2142]' : 'text-[#5E5A56] hover:text-[#1A1817]'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${isLiked ? 'fill-[#6B2142]' : ''}`}
                          aria-hidden="true"
                        />
                        <span data-testid={`like-count-${post.id}`}>{likeCount}</span>
                      </button>

                      <button
                        type="button"
                        aria-label={`View ${post.comments.length} comments on post from ${post.dateLabel}`}
                        onClick={() => setActivePostId(post.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E5A56] hover:text-[#1A1817] tabular-nums cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{post.comments.length}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-pressed={isSaved}
                      aria-label={`${isSaved ? 'Remove saved' : 'Save'} post from ${post.dateLabel}`}
                      onClick={() => onToggleSave(post.id)}
                      className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer transition-colors ${
                        isSaved ? 'text-[#6B2142]' : 'text-[#5E5A56] hover:text-[#1A1817]'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-[#6B2142]' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#1A1817]">{post.caption}</p>
                  <p className="mt-2 text-xs text-[#5E5A56]">
                    {post.tags.map((tag) => `#${tag}`).join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5E2DD] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActivePostId(post.id)}
                    className="text-xs font-medium text-[#5E5A56] hover:text-[#1A1817] cursor-pointer"
                  >
                    Read & Comment
                  </button>
                  <button
                    type="button"
                    onClick={() => onOrderPreset(post.linkedPreset)}
                    className="text-xs font-medium text-[#6B2142] hover:text-[#521832] cursor-pointer"
                  >
                    Order this style
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Social Post Detail & Comments Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-modal-title"
          className="fixed inset-0 z-50 bg-[#1A1817]/75 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePostId(null);
          }}
        >
          <div className="bg-white rounded-sm max-w-4xl w-full border border-[#E5E2DD] grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-hidden">
            <div className="md:col-span-6 bg-[#F4F3F1] min-h-[260px]">
              <SafeImage
                src={activePost.image}
                alt={activePost.alt}
                fallbackTitle={activePost.handle}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-6 p-6 flex flex-col justify-between overflow-y-auto max-h-[90vh]">
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E2DD]">
                  <div>
                    <h2 id="social-modal-title" className="font-sans text-sm font-semibold text-[#1A1817]">
                      {activePost.handle}
                    </h2>
                    <p className="text-xs text-[#5E5A56]">
                      {activePost.platform} · {activePost.dateLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close social post"
                    onClick={() => setActivePostId(null)}
                    className="w-9 h-9 -mt-1 -mr-1 inline-flex items-center justify-center text-[#5E5A56] hover:text-[#1A1817] cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#1A1817]">{activePost.caption}</p>

                <div className="mt-6 pt-5 border-t border-[#E5E2DD]">
                  <p className="text-xs font-semibold text-[#5E5A56]">
                    Comments ({activePost.comments.length})
                  </p>
                  {activePost.comments.length === 0 ? (
                    <p className="mt-3 text-sm text-[#5E5A56]">
                      No comments yet. Leave the first note below.
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-3">
                      {activePost.comments.map((comment) => (
                        <li key={comment.id} className="text-sm pb-3 border-b border-[#E5E2DD]/60 last:border-b-0">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#1A1817]">{comment.author}</span>
                            <span className="text-[#5E5A56]">{comment.timeAgo}</span>
                          </div>
                          <p className="mt-1 text-[#5E5A56]">{comment.text}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5E2DD] space-y-4">
                <form onSubmit={handleCommentSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="comment-author" className="sr-only">
                      Your name
                    </label>
                    <input
                      id="comment-author"
                      type="text"
                      placeholder="Your name (optional)"
                      value={commentAuthor}
                      onChange={(e) => setCommentAuthor(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <label htmlFor="comment-input" className="sr-only">
                      Add a comment
                    </label>
                    <input
                      id="comment-input"
                      type="text"
                      placeholder="Add a comment on this cake..."
                      value={commentText}
                      onChange={(e) => {
                        setCommentText(e.target.value);
                        if (commentError) setCommentError('');
                      }}
                      className="flex-1 px-3 py-2 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-medium bg-[#1A1817] text-white rounded-sm hover:bg-[#332F2D] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Post
                    </button>
                  </div>
                  {commentError && (
                    <p role="alert" className="text-xs text-red-700">
                      {commentError}
                    </p>
                  )}
                </form>

                <button
                  type="button"
                  onClick={() => {
                    const preset = activePost.linkedPreset;
                    setActivePostId(null);
                    onOrderPreset(preset);
                  }}
                  className="w-full py-2.5 px-4 bg-[#6B2142] text-white text-sm font-medium rounded-sm hover:bg-[#521832] transition-colors cursor-pointer"
                >
                  Commission This Style
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
