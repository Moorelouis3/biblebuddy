"use client";

import { useEffect, useState, useCallback } from "react";
import { checkContent } from "@/lib/contentFilter";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { triggerSmokeDelete } from "@/components/SmokeDeleteEffect";
import { triggerToast } from "@/components/AppToast";
import { ModalShell } from "@/components/ModalShell";
import TextareaMentionInput from "@/components/TextareaMentionInput";
import MentionText from "@/components/MentionText";
import ReportBlockMenu from "@/components/ReportBlockMenu";
import UserBadge from "@/components/UserBadge";
import LevelBadge from "@/components/LevelBadge";
import { useBlockedUserIds } from "@/lib/userBlocks";
import { requestAutoReplyDraft } from "@/lib/requestAutoReplyDraft";
import {
  extractMentionedItemsFromText,
  loadGroupPostMentions,
  type MentionCatalogItem,
} from "@/lib/groupPostMentions";
import { buildFullName, hasRequiredFullName, splitFullName } from "@/lib/profileName";
import { useT, type Translate } from "@/lib/i18n/useT";

const ADMIN_EMAIL = "moorelouis3@gmail.com";

/**
 * The stand-in name for somebody without a full name. It is also what gets
 * saved as article_comments.user_name, so the English stays the stored value
 * and only the display is translated.
 */
const MEMBER_FALLBACK = "Bible Buddy Member";
const LOAD_FAILED_MARKER = "__comments_load_failed__";

function uuidv4() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

interface Comment {
  id: string;
  article_slug: string;
  user_id: string;
  user_name: string;
  content: string;
  parent_id: string | null;
  created_at: string;
  updated_at: string | null;
  is_deleted: boolean;
  profile_image_url?: string | null;
  member_badge?: string | null;
  is_paid?: boolean | null;
  current_level?: number | null;
  current_streak?: number | null;
  selected_streak_flame?: string | null;
  like_count?: number;
  liked?: boolean;
  replies?: Comment[];
}

interface CommentLiker {
  user_id: string;
  display_name: string;
  username: string | null;
  profile_image_url: string | null;
}

interface CommentSectionProps {
  articleSlug: string;
  headingText?: string;
  placeholderText?: string;
  submitButtonText?: string;
  variant?: "default" | "plain";
  onPosted?: () => void;
  onUserHasPosted?: () => void;
}

function groupComments(comments: Comment[]): Comment[] {
  const map: Record<string, Comment & { replies: Comment[] }> = {};
  const roots: Comment[] = [];
  comments.forEach((c) => {
    map[c.id] = { ...c, replies: [] };
  });
  comments.forEach((c) => {
    if (c.parent_id && map[c.parent_id]) {
      map[c.parent_id].replies.push(map[c.id]);
    } else if (!c.parent_id) {
      roots.push(map[c.id]);
    }
  });
  return roots;
}

function timeAgo(date: string, t: Translate) {
  const now = new Date();
  const then = new Date(date);
  const diff = (now.getTime() - then.getTime()) / 1000;
  if (diff < 60) return t("misc.comments.justNow");
  if (diff < 3600) return t("misc.comments.minutesAgo", { count: Math.floor(diff / 60) });
  if (diff < 86400) return t("misc.comments.hoursAgo", { count: Math.floor(diff / 3600) });
  return then.toLocaleDateString(t.locale);
}

function avatarColor(seed: string) {
  const palette = ["#4a9b6f", "#5b8dd9", "#c97b3e", "#9b6bb5", "#d45f7a", "#3ea8a8"];
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = seed.charCodeAt(index) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
}

export default function CommentSection({
  articleSlug,
  headingText: headingTextProp,
  placeholderText: placeholderTextProp,
  submitButtonText: submitButtonTextProp,
  variant = "default",
  onPosted,
  onUserHasPosted,
}: CommentSectionProps) {
  const t = useT();
  // Callers that pass their own wording keep it; the defaults follow the reader's language.
  const headingText = headingTextProp ?? t("misc.comments.heading");
  const placeholderText = placeholderTextProp ?? t("misc.comments.placeholder");
  const submitButtonText = submitButtonTextProp ?? t("misc.comments.submit");
  const showName = (name: string) => (name === MEMBER_FALLBACK ? t("misc.comments.member") : name);
  const [comments, setComments] = useState<Comment[]>([]);
  const blockedUserIds = useBlockedUserIds();
  const [user, setUser] = useState<{ id: string; name: string } | null>(null);
  const [content, setContent] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentUserBadge, setCurrentUserBadge] = useState<string | null>(null);
  const [currentUserProfileImage, setCurrentUserProfileImage] = useState<string | null>(null);
  const [currentUserIsAdmin, setCurrentUserIsAdmin] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingCommentText, setEditingCommentText] = useState("");
  const [savingCommentId, setSavingCommentId] = useState<string | null>(null);
  const [mentionItems, setMentionItems] = useState<MentionCatalogItem[]>([]);
  const [autoReplyLoadingId, setAutoReplyLoadingId] = useState<string | null>(null);
  const [likeLoadingIds, setLikeLoadingIds] = useState<Set<string>>(new Set());
  const [likersOpen, setLikersOpen] = useState(false);
  const [likersLoading, setLikersLoading] = useState(false);
  const [likers, setLikers] = useState<CommentLiker[]>([]);
  const [likersCount, setLikersCount] = useState<number | null>(null);
  const [completeProfileOpen, setCompleteProfileOpen] = useState(false);
  const [profileFirstName, setProfileFirstName] = useState("");
  const [profileLastName, setProfileLastName] = useState("");
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileCompletionError, setProfileCompletionError] = useState<string | null>(null);
  const [currentUserHasValidName, setCurrentUserHasValidName] = useState(false);

  const currentUserCanPost = Boolean(user && currentUserHasValidName && currentUserProfileImage);

  const hydrateUser = useCallback(async (userId?: string | null, email?: string | null) => {
    if (!userId) {
      setUser(null);
      setCurrentUserBadge(null);
      setCurrentUserProfileImage(null);
      setCurrentUserIsAdmin(false);
      setCurrentUserHasValidName(false);
      return;
    }

    let displayName = "";
    let profileImageUrl: string | null = null;
    try {
      const { data: profile } = await supabase
        .from("profile_stats")
        .select("display_name, username, profile_image_url, member_badge")
        .eq("user_id", userId)
        .maybeSingle();
      const authProfileName = "";
      const candidateName = profile?.display_name?.trim() || authProfileName;
      const isValidName = hasRequiredFullName(candidateName);
      displayName = isValidName ? candidateName : "";
      setCurrentUserHasValidName(isValidName);
      profileImageUrl = profile?.profile_image_url || null;
      setCurrentUserBadge(profile?.member_badge ?? null);
    } catch (err) {
      console.error("[CommentSection] Error fetching profile:", err);
      setCurrentUserHasValidName(false);
    }

    try {
      const { data: profileRow } = await supabase
        .from("profile_stats")
        .select("member_badge, profile_image_url")
        .eq("user_id", userId)
        .maybeSingle();
      setCurrentUserBadge(profileRow?.member_badge ?? null);
      setCurrentUserProfileImage(profileRow?.profile_image_url ?? profileImageUrl);
      setCurrentUserIsAdmin((email || "").toLowerCase() === ADMIN_EMAIL);
    } catch {
      setCurrentUserProfileImage(profileImageUrl);
      setCurrentUserIsAdmin((email || "").toLowerCase() === ADMIN_EMAIL);
    }

    const safeName = displayName || MEMBER_FALLBACK;
    const nameParts = splitFullName(displayName);
    setProfileFirstName(nameParts.firstName);
    setProfileLastName(nameParts.lastName);
    setProfileImagePreview(profileImageUrl);
    setUser({ id: userId, name: safeName });
  }, []);

  const fetchComments = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("article_comments")
      .select("*")
      .eq("article_slug", articleSlug)
      .order("created_at", { ascending: true });
    setLoading(false);
    if (error) {
      // A marker rather than the sentence: this callback can outlive the
      // render whose language it saw, so the words are picked when shown.
      setError(LOAD_FAILED_MARKER);
      return;
    }

    const rows = ((data || []) as Comment[]).map((row) => ({
      ...row,
      user_name: hasRequiredFullName(row.user_name) ? row.user_name : MEMBER_FALLBACK,
      like_count: Math.max(0, Number(row.like_count || 0)),
      liked: false,
    }));
    const commentIds = rows.map((row) => row.id);

    if (commentIds.length > 0) {
      try {
        const { data: likeRows, error: likeError } = await supabase
          .from("article_comment_likes")
          .select("comment_id, user_id")
          .in("comment_id", commentIds);

        if (!likeError && likeRows) {
          const countMap = new Map<string, number>();
          const likedSet = new Set<string>();
          likeRows.forEach((like: { comment_id: string; user_id: string }) => {
            countMap.set(like.comment_id, (countMap.get(like.comment_id) || 0) + 1);
            if (user?.id && like.user_id === user.id) likedSet.add(like.comment_id);
          });

          rows.forEach((row) => {
            row.like_count = countMap.get(row.id) || 0;
            row.liked = likedSet.has(row.id);
          });
        } else if (likeError) {
          console.error("[CommentSection] Could not load article comment likes:", likeError);
        }
      } catch (likeError) {
        console.error("[CommentSection] Could not load article comment likes:", likeError);
      }
    }

    setComments(rows);
    if (user?.id && rows.some((row) => row.user_id === user.id && !row.is_deleted)) {
      onUserHasPosted?.();
    }

    const userIds = [...new Set(rows.map((c) => c.user_id))];
    if (userIds.length === 0) return;
    try {
      const { data: profiles } = await supabase
        .from("profile_stats")
        .select("user_id, display_name, profile_image_url, member_badge, is_paid, current_level, current_streak, selected_streak_flame")
        .in("user_id", userIds);
      if (!profiles || profiles.length === 0) return;
      const profileMap: Record<string, { display_name: string | null; profile_image_url: string | null; member_badge: string | null; is_paid: boolean; current_level: number | null; current_streak: number | null; selected_streak_flame: string | null }> = {};
      profiles.forEach((p) => {
        profileMap[p.user_id] = {
          display_name: hasRequiredFullName(p.display_name) ? p.display_name : null,
          profile_image_url: p.profile_image_url ?? null,
          member_badge: p.member_badge ?? null,
          is_paid: p.is_paid === true,
          current_level: p.current_level ?? null,
          current_streak: p.current_streak ?? null,
          selected_streak_flame: p.selected_streak_flame ?? null,
        };
      });
      setComments((prev) =>
        prev.map((c) => ({
          ...c,
          user_name: profileMap[c.user_id]?.display_name ?? MEMBER_FALLBACK,
          profile_image_url: profileMap[c.user_id]?.profile_image_url ?? null,
          member_badge: profileMap[c.user_id]?.member_badge ?? null,
          is_paid: profileMap[c.user_id]?.is_paid ?? false,
          current_level: profileMap[c.user_id]?.current_level ?? null,
          current_streak: profileMap[c.user_id]?.current_streak ?? null,
          selected_streak_flame: profileMap[c.user_id]?.selected_streak_flame ?? null,
        })),
      );
    } catch {
      // Profile enrichment failed; comments still render.
    }
  }, [articleSlug, user?.id]);

  useEffect(() => {
    if (typeof window === "undefined" || comments.length === 0) return;
    const hash = window.location.hash;
    if (!hash.startsWith("#comment-")) return;
    const targetId = hash.slice(1);

    function tryScroll(attemptsLeft: number) {
      const el = document.getElementById(targetId);
      if (!el) {
        if (attemptsLeft > 0) setTimeout(() => tryScroll(attemptsLeft - 1), 200);
        return;
      }
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.style.transition = "background-color 0.3s ease";
      el.style.backgroundColor = "#fff5e8";
      setTimeout(() => {
        el.style.backgroundColor = "";
        setTimeout(() => {
          el.style.transition = "";
        }, 600);
      }, 2500);
    }

    const timer = setTimeout(() => tryScroll(5), 150);
    return () => clearTimeout(timer);
  }, [comments]);

  useEffect(() => {
    void fetchComments();
    void (async () => {
      const [{ data: userData }, { data: sessionData }] = await Promise.all([
        supabase.auth.getUser(),
        supabase.auth.getSession(),
      ]);

      const authUser = userData.user ?? sessionData.session?.user ?? null;
      await hydrateUser(authUser?.id ?? null, authUser?.email ?? null);
    })();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      await hydrateUser(session?.user?.id ?? null, session?.user?.email ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchComments, hydrateUser]);

  useEffect(() => {
    void (async () => {
      try {
        const items = await loadGroupPostMentions(supabase);
        setMentionItems(items);
      } catch (mentionError) {
        console.error("[CommentSection] Could not load mention items:", mentionError);
      }
    })();
  }, []);

  async function notifyMentionedUsers(
    commentId: string,
    text: string,
  ) {
    if (!user) return;

    const mentionedUsers = extractMentionedItemsFromText(text, mentionItems, ["user"])
      .map((item) => {
        const userId = item.key.startsWith("user:") ? item.key.slice(5) : null;
        return userId ? { userId, label: item.label } : null;
      })
      .filter((item): item is { userId: string; label: string } => Boolean(item))
      .filter((item) => item.userId !== user.id);

    if (mentionedUsers.length === 0) return;

    const notificationRows = mentionedUsers.map((mentionedUser) => ({
      user_id: mentionedUser.userId,
      type: "comment_mention",
      from_user_id: user.id,
      from_user_name: user.name,
      article_slug: articleSlug,
      comment_id: commentId,
      message: `${user.name} mentioned you in a comment.`,
    }));

    const { error: notificationError } = await supabase
      .from("notifications")
      .insert(notificationRows);

    if (notificationError) {
      console.error("[CommentSection] Could not send mention notifications:", notificationError);
    }
  }

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !content.trim()) return;
    if (!currentUserCanPost) {
      setProfileCompletionError(null);
      const nameParts = splitFullName(currentUserHasValidName ? user.name : "");
      setProfileFirstName(nameParts.firstName);
      setProfileLastName(nameParts.lastName);
      setProfileImagePreview(currentUserProfileImage);
      setCompleteProfileOpen(true);
      return;
    }
    // Guideline 1.2: objectionable content is filtered before it is stored.
    const filtered = checkContent(content);
    if (!filtered.ok) {
      window.alert(t(filtered.reasonKey));
      return;
    }
    setLoading(true);
    const trimmedContent = content.trim();
    const insertedId = uuidv4();
    const { data: insertedComment, error } = await supabase.from("article_comments").insert({
      id: insertedId,
      article_slug: articleSlug,
      user_id: user.id,
      user_name: user.name,
      content: trimmedContent,
      parent_id: replyTo,
    }).select("id").single();
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      const postedCommentId = insertedComment?.id || insertedId;
      setComments((prev) => [
        ...prev,
        {
          id: postedCommentId,
          article_slug: articleSlug,
          user_id: user.id,
          user_name: user.name,
          content: trimmedContent,
          parent_id: replyTo,
          created_at: new Date().toISOString(),
          updated_at: null,
          is_deleted: false,
          profile_image_url: currentUserProfileImage,
          member_badge: currentUserBadge,
          is_paid: null,
          current_level: null,
          current_streak: null,
        },
      ]);
      setContent("");
      setReplyTo(null);
      await notifyMentionedUsers(postedCommentId, trimmedContent);
      triggerToast(t("misc.comments.posted"));
      onPosted?.();
    }
  };

  async function handleCompleteProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;

    const fullName = buildFullName(profileFirstName, profileLastName);
    if (!hasRequiredFullName(fullName)) {
      setProfileCompletionError(t("misc.comments.errName"));
      return;
    }
    if (!profileImageFile && !currentUserProfileImage) {
      setProfileCompletionError(t("misc.comments.errPhoto"));
      return;
    }

    setProfileSaving(true);
    setProfileCompletionError(null);
    try {
      let imageUrl = currentUserProfileImage;
      if (profileImageFile) {
        const ext = profileImageFile.name.split(".").pop() || "jpg";
        const path = `${user.id}/avatar.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(path, profileImageFile, { upsert: true });
        if (uploadError) throw uploadError;
        const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
        imageUrl = urlData.publicUrl;
      }

      const { error: saveError } = await supabase
        .from("profile_stats")
        .upsert(
          {
            user_id: user.id,
            display_name: fullName,
            username: fullName,
            profile_image_url: imageUrl,
          },
          { onConflict: "user_id" },
        );
      if (saveError) throw saveError;

      await supabase.auth.updateUser({
        data: {
          firstName: profileFirstName.trim(),
          first_name: profileFirstName.trim(),
          lastName: profileLastName.trim(),
          last_name: profileLastName.trim(),
          display_name: fullName,
        },
      });

      setUser({ id: user.id, name: fullName });
      setCurrentUserHasValidName(true);
      setCurrentUserProfileImage(imageUrl);
      setProfileImageFile(null);
      setProfileImagePreview(imageUrl);
      setCompleteProfileOpen(false);
      triggerToast(t("misc.comments.profileUpdated"));
    } catch (err) {
      setProfileCompletionError(err instanceof Error ? err.message : t("misc.comments.profileFailed"));
    } finally {
      setProfileSaving(false);
    }
  }

  const handleDelete = async (id: string) => {
    triggerSmokeDelete();
    setLoading(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;

      if (!accessToken) {
        throw new Error(t("misc.comments.sessionFailed"));
      }

      const response = await fetch("/api/comments/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          kind: "article_comment",
          commentId: id,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || t("misc.comments.deleteFailed"));
      }

      void fetchComments();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("misc.comments.deleteFailed"));
    }
    setLoading(false);
  };

  function canDeleteComment(comment: Comment) {
    return (
      !!user &&
      (
        comment.user_id === user.id ||
        currentUserBadge === "moderator" ||
        currentUserIsAdmin
      )
    );
  }

  function canEditComment(comment: Comment) {
    return !!user && comment.user_id === user.id;
  }

  const handleSaveCommentEdit = async (comment: Comment) => {
    const nextContent = editingCommentText.trim();
    if (!nextContent || savingCommentId) return;

    setSavingCommentId(comment.id);
    setError(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;

      if (!accessToken) {
        throw new Error(t("misc.comments.sessionFailed"));
      }

      const response = await fetch("/api/comments/edit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          kind: "article_comment",
          commentId: comment.id,
          content: nextContent,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || t("misc.comments.saveFailed"));
      }

      setComments((prev) =>
        prev.map((item) =>
          item.id === comment.id
            ? {
                ...item,
                content: payload.comment?.content ?? nextContent,
                updated_at: payload.comment?.updated_at ?? new Date().toISOString(),
              }
            : item
        )
      );
      setEditingCommentId(null);
      setEditingCommentText("");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("misc.comments.saveFailed"));
    }
    setSavingCommentId(null);
  };

  const handleAutoReply = async (comment: Comment) => {
    if (!currentUserIsAdmin) return;
    if (autoReplyLoadingId) return;
    setAutoReplyLoadingId(comment.id);
    setError(null);
    setReplyTo(comment.id);

    try {
      const draft = await requestAutoReplyDraft({
        // The draft prompt stays English, as it always was.
        originalPostTitle: (headingTextProp ?? "Comments") || articleSlug,
        originalPostContent: `Article: ${articleSlug}`,
        targetCommentContent: comment.content,
        targetDisplayName: comment.user_name,
      });
      setContent(draft);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("misc.comments.draftFailed"));
    }

    setAutoReplyLoadingId(null);
  };

  async function handleToggleLike(comment: Comment) {
    if (!user || likeLoadingIds.has(comment.id)) return;

    const wasLiked = comment.liked === true;
    setLikeLoadingIds((prev) => new Set(prev).add(comment.id));
    setComments((prev) =>
      prev.map((item) =>
        item.id === comment.id
          ? {
              ...item,
              liked: !wasLiked,
              like_count: Math.max(0, (item.like_count || 0) + (wasLiked ? -1 : 1)),
            }
          : item,
      ),
    );

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) throw new Error(t("misc.comments.signInToLike"));

      const response = await fetch("/api/comments/like", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ commentId: comment.id, liked: !wasLiked }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.error || t("misc.comments.likeFailed"));

      setComments((prev) =>
        prev.map((item) =>
          item.id === comment.id
            ? {
                ...item,
                liked: payload.liked === true,
                like_count: Math.max(0, Number(payload.like_count ?? item.like_count ?? 0)),
              }
            : item,
        ),
      );
    } catch (err) {
      setComments((prev) =>
        prev.map((item) =>
          item.id === comment.id
            ? {
                ...item,
                liked: wasLiked,
                like_count: Math.max(0, (item.like_count || 0) + (wasLiked ? 1 : -1)),
              }
            : item,
        ),
      );
      triggerToast(err instanceof Error ? err.message : t("misc.comments.likeFailed"));
    } finally {
      setLikeLoadingIds((prev) => {
        const next = new Set(prev);
        next.delete(comment.id);
        return next;
      });
    }
  }

  async function openLikers(comment: Comment) {
    if (!comment.like_count) return;

    setLikersOpen(true);
    setLikersLoading(true);
    setLikers([]);
    setLikersCount(comment.like_count);

    try {
      const { data: likeRows, error: likeError } = await supabase
        .from("article_comment_likes")
        .select("user_id")
        .eq("comment_id", comment.id);

      if (likeError) throw likeError;

      const userIds = [...new Set((likeRows || []).map((row: { user_id: string }) => row.user_id))];
      if (userIds.length === 0) {
        setLikers([]);
        return;
      }

      const { data: profiles, error: profileError } = await supabase
        .from("profile_stats")
        .select("user_id, display_name, profile_image_url")
        .in("user_id", userIds);

      if (profileError) throw profileError;

      const profileMap = new Map<string, { display_name: string | null; profile_image_url: string | null }>();
      (profiles || []).forEach((profile: { user_id: string; display_name: string | null; profile_image_url: string | null }) => {
        profileMap.set(profile.user_id, {
          display_name: hasRequiredFullName(profile.display_name) ? profile.display_name : null,
          profile_image_url: profile.profile_image_url,
        });
      });

      setLikers(
        userIds.map((userId) => {
          const profile = profileMap.get(userId);
          return {
            user_id: userId,
            username: null,
            display_name: profile?.display_name || MEMBER_FALLBACK,
            profile_image_url: profile?.profile_image_url ?? null,
          };
        }),
      );
    } catch (err) {
      triggerToast(err instanceof Error ? err.message : t("misc.comments.likesFailed"));
    } finally {
      setLikersLoading(false);
    }
  }

  // Blocked users' comments (and the replies under them) are hidden.
  const visibleComments = blockedUserIds.size > 0 ? comments.filter((c) => !blockedUserIds.has(c.user_id)) : comments;

  const renderComments = (items: Comment[], depth = 0) =>
    items.length === 0
      ? null
      : items.map((c) => (
          <div
            key={c.id}
            id={`comment-${c.id}`}
            className={`${depth === 0 ? "mt-4" : "mt-3 border-l border-[var(--bb-card-border,#e8ddd0)] pl-2 sm:pl-3"} flex gap-2 transition-all sm:gap-3`}
          >
            <Link href={`/profile/${c.user_id}`} className="mt-0.5 flex-shrink-0">
              {c.profile_image_url ? (
                <img src={c.profile_image_url} alt={showName(c.user_name)} className="h-7 w-7 rounded-full object-cover transition hover:opacity-80 sm:h-8 sm:w-8" />
              ) : (
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white transition hover:opacity-80 sm:h-8 sm:w-8 sm:text-sm"
                  style={{ backgroundColor: avatarColor(c.user_id) }}
                >
                  {c.user_name.charAt(0).toUpperCase()}
                </div>
              )}
            </Link>
            <div className="min-w-0 flex-1">
              <div
                className={`rounded-2xl border px-3 py-2.5 ${
                  variant === "plain" ? "border-[var(--bb-card-border,#e5e7eb)] bg-[var(--bb-card,#ffffff)]" : "border-[var(--bb-card-border,#efe5d9)] bg-[var(--bb-surface-soft,#faf7f2)]"
                }`}
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/profile/${c.user_id}`} className="text-xs font-semibold text-[var(--bb-text-primary,#1f2937)] hover:underline">
                        {showName(c.user_name)}
                      </Link>
                      {/* Identity first, then the earned level. Founder Buddy
                          must never be replaced or outranked by a level number
                          (Louis, 2026-11-10), so UserBadge always precedes
                          LevelBadge. Both values were already being fetched
                          here and discarded, so this adds no query. A chip and
                          not a ring: this row is dense. */}
                      <UserBadge customBadge={c.member_badge} isPaid={c.is_paid} />
                      <LevelBadge currentLevel={c.current_level} />
                      <span className="text-xs text-gray-400">{timeAgo(c.created_at, t)}</span>
                    </div>
                    {editingCommentId === c.id ? (
                      <div className="mt-2 space-y-2">
                        <TextareaMentionInput
                          className="w-full resize-none rounded-xl border border-[#ead8c4] bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-[#d6b18b]"
                          rows={3}
                          value={editingCommentText}
                          onChange={setEditingCommentText}
                          mentionItems={mentionItems}
                          placeholder={t("misc.comments.editPlaceholder")}
                          required
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleSaveCommentEdit(c)}
                            disabled={savingCommentId === c.id || !editingCommentText.trim()}
                            className="rounded-xl px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                            style={{ backgroundColor: "var(--bb-cv-action-bg, #5a9a5a)" }}
                          >
                            {savingCommentId === c.id ? t("misc.common.saving") : t("misc.common.save")}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCommentId(null);
                              setEditingCommentText("");
                            }}
                            className="rounded-xl border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                          >
                            {t("misc.common.cancel")}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <MentionText
                        text={c.content}
                        items={mentionItems}
                        className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-[var(--bb-text-secondary,#374151)]"
                      />
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-1 flex items-center gap-4 px-1">
                <button
                  type="button"
                  onClick={() => void handleToggleLike(c)}
                  disabled={!user || likeLoadingIds.has(c.id)}
                  className={`text-xs font-semibold transition disabled:opacity-50 ${
                    c.liked ? "text-red-500" : "text-gray-400 hover:text-red-500"
                  }`}
                >
                  {c.liked ? t("misc.comments.liked") : t("misc.comments.like")}
                </button>
                {(c.like_count || 0) > 0 ? (
                  <button
                    type="button"
                    onClick={() => void openLikers(c)}
                    className="text-xs font-semibold text-gray-400 transition hover:text-gray-700"
                  >
                    {t.plural(c.like_count || 0, "misc.comments.likeCount.one", "misc.comments.likeCount.other")}
                  </button>
                ) : null}
                <button
                  className="text-xs font-semibold text-gray-400 transition hover:text-[#b7794d]"
                  onClick={() => {
                    setReplyTo(replyTo === c.id ? null : c.id);
                    setContent("");
                  }}
                >
                  {t("misc.comments.reply")}
                </button>
                {currentUserIsAdmin && (
                  <button
                    type="button"
                    onClick={() => void handleAutoReply(c)}
                    disabled={autoReplyLoadingId === c.id}
                    className="text-xs font-semibold text-gray-400 transition hover:text-[#4a9b6f] disabled:opacity-50"
                  >
                    {autoReplyLoadingId === c.id ? t("misc.comments.writing") : t("misc.comments.autoReply")}
                  </button>
                )}
                {canEditComment(c) && editingCommentId !== c.id && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCommentId(c.id);
                      setEditingCommentText(c.content);
                      setReplyTo(null);
                      setContent("");
                    }}
                    className="text-xs font-semibold text-gray-400 transition hover:text-[#4a9b6f]"
                  >
                    {t("misc.comments.edit")}
                  </button>
                )}
                {canDeleteComment(c) && (
                  <button
                    type="button"
                    onClick={() => void handleDelete(c.id)}
                    disabled={loading}
                    className="text-xs font-semibold text-gray-400 transition hover:text-red-500 disabled:opacity-50"
                  >
                    {t("misc.comments.delete")}
                  </button>
                )}
                {user && c.user_id !== user.id && (
                  <ReportBlockMenu
                    targetUserId={c.user_id}
                    targetName={c.user_name}
                    contentType="comment"
                    contentId={c.id}
                    currentUserId={user.id}
                    size="sm"
                    align="left"
                    className="-ml-2"
                  />
                )}
              </div>
              {replyTo === c.id && (
                <form onSubmit={handlePost} className="mt-2 flex items-end gap-2">
                  <TextareaMentionInput
                    className="w-full resize-none rounded-xl border border-[#eadfce] bg-white px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d6b18b]"
                    rows={1}
                    value={content}
                    onChange={setContent}
                    mentionItems={mentionItems}
                    onEnterSubmit={() => void handlePost({ preventDefault() {} } as React.FormEvent)}
                    placeholder={t("misc.comments.replyPlaceholder")}
                    required
                  />
                  <button
                    type="submit"
                    className="flex-shrink-0 rounded-xl bg-[#4a9b6f] px-3 py-2 text-sm font-semibold text-white transition disabled:opacity-40"
                    disabled={loading || !content.trim()}
                  >
                    {t("misc.comments.reply")}
                  </button>
                </form>
              )}
              {c.replies && c.replies.length > 0 && <div className="mt-2">{renderComments(c.replies, depth + 1)}</div>}
            </div>
          </div>
        ));

  return (
    <section className="mt-0">
      <div className="mx-auto max-w-2xl">
        {headingText ? <h2 className="mb-2 text-xl font-bold text-gray-900">{headingText}</h2> : null}
        {error && (
          <div className="mb-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error === LOAD_FAILED_MARKER ? t("misc.comments.loadFailed") : error}
          </div>
        )}
        {user && !replyTo && (
          <form
            onSubmit={handlePost}
            className={
              variant === "plain"
                ? "flex items-center gap-3 rounded-2xl border border-green-200 bg-white px-4 py-4 shadow-sm"
                : "flex items-end gap-3"
            }
          >
            {user && (
              <Link href={`/profile/${user.id}`} className="flex-shrink-0">
                {currentUserProfileImage ? (
                  <img
                    src={currentUserProfileImage}
                    alt={showName(user.name)}
                    className={`${variant === "plain" ? "h-12 w-12" : "h-9 w-9"} rounded-full object-cover`}
                  />
                ) : (
                  <div
                    className={`flex ${variant === "plain" ? "h-12 w-12" : "h-9 w-9"} items-center justify-center rounded-full text-sm font-bold text-white`}
                    style={{ backgroundColor: avatarColor(user.id) }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </Link>
            )}
            <div
              className={`flex flex-1 items-center gap-2 ${
                variant === "plain" ? "min-h-[44px] bg-white px-0 py-0" : "rounded-2xl bg-gray-100 px-4 py-3"
              }`}
            >
              <TextareaMentionInput
                className={
                  variant === "plain"
                    ? "h-6 max-h-6 min-h-0 flex-1 resize-none overflow-hidden bg-transparent text-base font-semibold leading-6 text-gray-900 placeholder-gray-900 outline-none"
                    : "max-h-28 flex-1 resize-none overflow-hidden bg-transparent text-sm text-gray-900 placeholder-gray-400 outline-none"
                }
                rows={1}
                value={content}
                onChange={setContent}
                mentionItems={mentionItems}
                onEnterSubmit={() => void handlePost({ preventDefault() {} } as React.FormEvent)}
                placeholder={placeholderText}
                required
              />
              <button
                type="submit"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition disabled:opacity-40"
                style={{ backgroundColor: "var(--bb-cv-action-bg, #4a9b6f)" }}
                disabled={loading || !content.trim()}
                aria-label={submitButtonText}
              >
                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </form>
        )}
        <div>
          {visibleComments.length === 0 ? (
            <div
              className={`mt-4 rounded-xl border px-5 py-10 text-center text-sm text-gray-500 ${
                variant === "plain" ? "border-gray-200 bg-white" : "border-dashed border-[#ead8c4] bg-[#fffaf4]"
              }`}
            >
              {t("misc.comments.empty")}
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-3">{renderComments(groupComments(visibleComments))}</div>
          )}
        </div>
        {!user && <div className="mt-4 text-center text-sm text-gray-500">{t("misc.comments.signIn")}</div>}
      </div>
      <ModalShell isOpen={completeProfileOpen} onClose={() => setCompleteProfileOpen(false)} zIndex="z-[120]" backdropColor="bg-black/50">
        <form onSubmit={handleCompleteProfile} className="mx-4 w-full max-w-md rounded-3xl bg-white p-6 text-gray-950 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#2f7fe8]">{t("misc.comments.completeProfile")}</p>
              <h3 className="mt-1 text-2xl font-black">{t("misc.comments.beforePost")}</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-gray-600">
                {t("misc.comments.beforePostBody")}
              </p>
            </div>
            <button type="button" onClick={() => setCompleteProfileOpen(false)} className="text-2xl leading-none text-gray-500 hover:text-gray-900" aria-label={t("misc.comments.closeProfile")}>
              ×
            </button>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full bg-blue-50 text-2xl font-black text-blue-500">
              {profileImagePreview ? <img src={profileImagePreview} alt="" className="h-full w-full object-cover" /> : "?"}
            </div>
            <label className="cursor-pointer rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-black text-blue-700">
              {t("misc.comments.addPhoto")}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0] || null;
                  setProfileImageFile(file);
                  setProfileImagePreview(file ? URL.createObjectURL(file) : currentUserProfileImage);
                }}
              />
            </label>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-black uppercase tracking-[0.12em] text-gray-500">{t("misc.comments.firstNameLabel")}</span>
              <input
                value={profileFirstName}
                onChange={(event) => setProfileFirstName(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
                placeholder={t("misc.common.firstName")}
              />
            </label>
            <label className="block">
              <span className="text-xs font-black uppercase tracking-[0.12em] text-gray-500">{t("misc.comments.lastNameLabel")}</span>
              <input
                value={profileLastName}
                onChange={(event) => setProfileLastName(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
                placeholder={t("misc.common.lastName")}
              />
            </label>
          </div>

          {profileCompletionError ? <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{profileCompletionError}</p> : null}

          <button
            type="submit"
            disabled={profileSaving}
            className="mt-5 w-full rounded-2xl bg-[#2f7fe8] px-5 py-3.5 text-sm font-black text-white shadow-[0_12px_26px_rgba(47,127,232,0.22)] disabled:opacity-60"
          >
            {profileSaving ? t("misc.common.saving") : t("misc.comments.saveContinue")}
          </button>
        </form>
      </ModalShell>
      <ModalShell isOpen={likersOpen} onClose={() => setLikersOpen(false)} zIndex="z-[110]" backdropColor="bg-black/50">
        <div className="mx-4 w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-xl font-black text-gray-950">
              {likersCount === null
                ? t("misc.comments.likesTitle")
                : t.plural(likersCount, "misc.comments.likersTitle.one", "misc.comments.likersTitle.other")}
            </h3>
            <button type="button" onClick={() => setLikersOpen(false)} className="text-2xl leading-none text-gray-500 hover:text-gray-900" aria-label={t("misc.comments.closeLikes")}>
              ×
            </button>
          </div>
          {likersLoading ? (
            <p className="py-6 text-center text-sm text-gray-500">{t("misc.comments.loadingLikes")}</p>
          ) : likers.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-500">{t("misc.comments.noLikes")}</p>
          ) : (
            <div className="space-y-3">
              {likers.map((liker) => (
                <Link key={liker.user_id} href={`/profile/${liker.user_id}`} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white px-3 py-2 transition hover:bg-gray-50">
                  {liker.profile_image_url ? (
                    <img src={liker.profile_image_url} alt={showName(liker.display_name)} className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: avatarColor(liker.user_id) }}>
                      {liker.display_name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-gray-900">{showName(liker.display_name)}</p>
                    {liker.username ? <p className="truncate text-xs text-gray-500">@{liker.username}</p> : null}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </ModalShell>
    </section>
  );
}
